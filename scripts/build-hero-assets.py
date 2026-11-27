#!/usr/bin/env python3
"""
Build seamless looping hero video assets (hero.mp4, hero.webm),
portrait-bust.webp (480x600), and og.jpg (1200x630) from intro.mp4 and IDcard.jpeg.

Requirements:
  - ffmpeg & ffprobe in PATH
  - numpy (pip install numpy)
  - Pillow (pip install pillow) for portrait-bust.webp / og.jpg fallback
"""

import argparse
import json
import os
import subprocess
import sys
import tempfile
import wave
from pathlib import Path

import numpy as np


def run(cmd: list[str]) -> None:
    print("+", " ".join(cmd))
    subprocess.run(cmd, check=True)


def probe_video(path: Path) -> dict:
    out = subprocess.check_output(
        [
            "ffprobe",
            "-v",
            "quiet",
            "-print_format",
            "json",
            "-show_streams",
            "-show_format",
            str(path),
        ],
        text=True,
    )
    return json.loads(out)


def crossfade_audio_wav(wav_in: Path, wav_out: Path, fade_sec: float = 0.5, loop_sec: float = 10.0) -> None:
    """
    Sample-accurate audio crossfade in numpy:
    Takes the first `loop_sec` seconds, crossfades the last `fade_sec` seconds
    into the first `fade_sec` seconds, and outputs `loop_sec - fade_sec` seconds
    matching the video xfade duration.
    """
    with wave.open(str(wav_in), "rb") as wf:
        n_channels = wf.getnchannels()
        sampwidth = wf.getsampwidth()
        framerate = wf.getframerate()
        n_frames = wf.getnframes()
        raw = wf.readframes(n_frames)

    if sampwidth != 2:
        raise ValueError(f"Expected 16-bit PCM WAV, got sampwidth={sampwidth}")

    samples = np.frombuffer(raw, dtype=np.int16).reshape(-1, n_channels).astype(np.float32)
    target_frames = int(round(loop_sec * framerate))
    fade_frames = int(round(fade_sec * framerate))

    if len(samples) < target_frames:
        # Pad with silence if source is shorter than loop_sec
        pad = np.zeros((target_frames - len(samples), n_channels), dtype=np.float32)
        samples = np.vstack([samples, pad])
    else:
        samples = samples[:target_frames]

    out_len = target_frames - fade_frames
    out = samples[:out_len].copy()

    # Crossfade: tail (last fade_frames) -> head (first fade_frames)
    t = np.linspace(0.0, 1.0, fade_frames, dtype=np.float32)[:, None]
    head = samples[:fade_frames]
    tail = samples[out_len : out_len + fade_frames]
    out[:fade_frames] = tail * (1.0 - t) + head * t

    out_int16 = np.clip(np.round(out), -32768, 32767).astype(np.int16)
    with wave.open(str(wav_out), "wb") as wf:
        wf.setnchannels(n_channels)
        wf.setsampwidth(2)
        wf.setframerate(framerate)
        wf.writeframes(out_int16.tobytes())


def main() -> None:
    parser = argparse.ArgumentParser(description="Build hero video and portrait assets.")
    parser.add_argument("--input", default="intro.mp4", help="Input intro video path")
    parser.add_argument("--photo", default="IDcard.jpeg", help="Optional portrait photo path")
    parser.add_argument("--crop", default=None, help="ffmpeg crop filter, e.g. crop=800:1000:560:80")
    parser.add_argument("--duration", type=float, default=10.0, help="Loop clip duration before crossfade (s)")
    parser.add_argument("--fade", type=float, default=0.5, help="Crossfade duration (s)")
    args = parser.parse_args()

    root = Path(__file__).resolve().parent.parent
    src_video = root / args.input
    src_photo = root / args.photo
    out_hero_dir = root / "public" / "hero"
    out_hero_dir.mkdir(parents=True, exist_ok=True)

    if not src_video.exists():
        print(f"Error: {src_video} not found", file=sys.stderr)
        sys.exit(1)

    info = probe_video(src_video)
    v_stream = next(s for s in info["streams"] if s["codec_type"] == "video")
    w, h = int(v_stream["width"]), int(v_stream["height"])

    # Default centered 4:5 (768x960 aspect) crop if not provided
    if args.crop:
        crop_filter = args.crop
    else:
        crop_h = min(h, int(h * 0.92))
        crop_w = min(w, int(crop_h * 768 / 960))
        crop_x = max(0, (w - crop_w) // 2)
        crop_y = max(0, (h - crop_h) // 2)
        crop_filter = f"crop={crop_w}:{crop_h}:{crop_x}:{crop_y}"

    vf_base = f"{crop_filter},scale=768:960:flags=lanczos,colorlevels=rimax=0.98:gimax=0.98:bimax=0.98"
    offset = args.duration - args.fade

    with tempfile.TemporaryDirectory() as tmp:
        tmp_dir = Path(tmp)
        trimmed_vid = tmp_dir / "trimmed.mp4"
        raw_wav = tmp_dir / "raw.wav"
        loop_wav = tmp_dir / "loop.wav"
        loop_vid = tmp_dir / "loop_video.mp4"

        # 1. Trim + crop + scale + whiten background
        run([
            "ffmpeg", "-y", "-i", str(src_video),
            "-t", str(args.duration),
            "-vf", vf_base,
            "-an", "-c:v", "libx264", "-crf", "14", "-preset", "fast",
            str(trimmed_vid),
        ])

        # 2. Extract audio & crossfade sample-accurately in numpy
        run([
            "ffmpeg", "-y", "-i", str(src_video),
            "-t", str(args.duration),
            "-vn", "-ac", "2", "-ar", "48000", "-c:a", "pcm_s16le",
            str(raw_wav),
        ])
        crossfade_audio_wav(raw_wav, loop_wav, fade_sec=args.fade, loop_sec=args.duration)

        # 3. Video xfade (last fade_sec into first fade_sec)
        run([
            "ffmpeg", "-y",
            "-i", str(trimmed_vid),
            "-i", str(trimmed_vid),
            "-filter_complex",
            f"[0:v]trim=start={args.fade},setpts=PTS-STARTPTS[main];"
            f"[1:v]trim=duration={args.fade},setpts=PTS-STARTPTS[head];"
            f"[main][head]xfade=transition=fade:duration={args.fade}:offset={offset - args.fade},format=yuv420p[v]",
            "-map", "[v]", "-an", "-c:v", "libx264", "-crf", "16", "-preset", "fast",
            str(loop_vid),
        ])

        # 4. Export hero.mp4 (H.264 yuv420p CRF 24, AAC 96k, +faststart)
        run([
            "ffmpeg", "-y",
            "-i", str(loop_vid), "-i", str(loop_wav),
            "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "24", "-preset", "slow",
            "-c:a", "aac", "-b:a", "96k", "-movflags", "+faststart",
            "-shortest", str(out_hero_dir / "hero.mp4"),
        ])

        # 5. Export hero.webm (VP9 CRF 36, Opus 80k)
        run([
            "ffmpeg", "-y",
            "-i", str(loop_vid), "-i", str(loop_wav),
            "-c:v", "libvpx-vp9", "-crf", "36", "-b:v", "0",
            "-c:a", "libopus", "-b:a", "80k",
            "-shortest", str(out_hero_dir / "hero.webm"),
        ])

    # 6. Export portrait-bust.webp (480x600) & og.jpg (1200x630)
    portrait_src = src_photo if src_photo.exists() else src_video
    run([
        "ffmpeg", "-y", "-i", str(portrait_src),
        "-vf", "scale=480:600:force_original_aspect_ratio=increase,crop=480:600",
        "-frames:v", "1", str(root / "public" / "portrait-bust.webp"),
    ])
    run([
        "ffmpeg", "-y", "-i", str(portrait_src),
        "-vf", "scale=1200:630:force_original_aspect_ratio=increase,crop=1200:630",
        "-frames:v", "1", "-q:v", "3", str(root / "public" / "og.jpg"),
    ])
    print("Done! Assets written to public/hero/, public/portrait-bust.webp, public/og.jpg")


if __name__ == "__main__":
    main()
