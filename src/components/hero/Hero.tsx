"use client";

import React, { useEffect, useRef, useState } from "react";
import { PROFILE } from "@/lib/data";
import { scrollToTarget } from "@/lib/scroll";

export function Hero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [soundOn, setSoundOn] = useState(false);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let unlocked = false;

    const tryPlayWithSound = async () => {
      try {
        video.muted = false;
        await video.play();
        setSoundOn(true);
        setAutoplayBlocked(false);
        unlocked = true;
      } catch {
        video.muted = true;
        setSoundOn(false);
        setAutoplayBlocked(true);
        try {
          await video.play();
        } catch {
          // Ignore if even muted autoplay is blocked
        }
      }
    };

    tryPlayWithSound();

    const unlock = async () => {
      if (unlocked || !videoRef.current) return;
      unlocked = true;
      try {
        videoRef.current.muted = false;
        await videoRef.current.play();
        setSoundOn(true);
        setAutoplayBlocked(false);
      } catch {
        // Keep muted if browser still blocks
      }
    };

    window.addEventListener("pointerdown", unlock, { once: true });
    window.addEventListener("keydown", unlock, { once: true });
    window.addEventListener("touchend", unlock, { once: true });

    return () => {
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
      window.removeEventListener("touchend", unlock);
    };
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section || !video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio < 0.35) {
          video.pause();
        } else {
          video.play().catch(() => {});
        }
      },
      { threshold: [0, 0.35, 0.7] }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const toggleSound = async () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.muted) {
      video.muted = false;
      try {
        await video.play();
        setSoundOn(true);
        setAutoplayBlocked(false);
      } catch {
        video.muted = true;
        setSoundOn(false);
      }
    } else {
      video.muted = true;
      setSoundOn(false);
    }
  };

  const handleHeroClick = (e: React.MouseEvent<HTMLElement>) => {
    const target = e.target as HTMLElement;
    if (target.closest("button, a")) return;
    toggleSound();
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      onClick={handleHeroClick}
      className="relative h-[100svh] min-h-[600px] max-h-[1080px] flex flex-col justify-end pt-20 pb-8 md:pb-12 overflow-hidden cursor-pointer"
    >
      {/* Giant outlined ghost word behind the person */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-center overflow-hidden z-0"
      >
        <span className="hero-ghost text-[22vw] md:text-[18vw] font-bold tracking-[-0.05em] leading-none uppercase">
          {PROFILE.firstName}
        </span>
      </div>

      {/* Full-bleed responsive hero video */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        <video
          ref={videoRef}
          muted
          loop
          playsInline
          preload="auto"
          aria-label={`Self-introduction video of ${PROFILE.name}`}
          className="w-full h-full object-cover object-center"
        >
          <source src="/hero/hero.webm" type="video/webm" />
          <source src="/hero/hero.mp4" type="video/mp4" />
        </video>
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-72 md:h-80 bg-gradient-to-t from-[var(--paper)] via-[var(--paper)]/90 to-transparent"
        />
      </div>

      {/* Bottom content bar: role heading + CTAs + sound button */}
      <div className="container-page relative z-20 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <p className="inline-block rounded-full bg-[var(--paper)]/85 backdrop-blur-sm px-3 py-1 font-mono text-xs uppercase tracking-[0.08em] text-[var(--ink)] mb-3 shadow-[inset_0_0_0_1px_var(--line)]">
            {PROFILE.name} — {PROFILE.location}
          </p>
          <h1 className="text-[clamp(36px,5.6vw,76px)] font-bold tracking-[-0.045em] leading-[0.98] text-[var(--ink)] max-w-[14ch]">
            {PROFILE.role}
          </h1>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => scrollToTarget("work")}
              className="btn-pill btn-pill-primary"
            >
              Explore work
            </button>
            <button
              type="button"
              onClick={() => scrollToTarget("contact")}
              className="btn-pill btn-pill-secondary"
            >
              Let&apos;s talk
            </button>
            <a
              href={PROFILE.resumePath}
              download="Tisha_Bagaria_Resume.pdf"
              className="btn-pill btn-pill-secondary"
            >
              Resume
            </a>
          </div>
        </div>

        {/* Icon-only round sound button (46px, solid ink) */}
        <div className="flex items-center self-end">
          <div className="relative inline-flex items-center justify-center">
            {autoplayBlocked && !soundOn && (
              <span
                aria-hidden="true"
                className="sound-ping absolute inset-0 rounded-full border border-[var(--ink)]"
              />
            )}
            <button
              type="button"
              onClick={toggleSound}
              aria-label={soundOn ? "Mute introduction video" : "Unmute introduction video"}
              aria-pressed={soundOn}
              className="relative w-[46px] h-[46px] rounded-full bg-[var(--ink)] text-white inline-flex items-center justify-center transition-transform duration-300 hover:scale-105"
            >
              {soundOn ? (
                <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
                  <rect x="3" y="2" width="2.8" height="10" rx="0.8" />
                  <rect x="8.2" y="2" width="2.8" height="10" rx="0.8" />
                </svg>
              ) : (
                <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
                  <path d="M4 2.3v9.4L11.5 7 4 2.3z" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      <style jsx>{`
        .hero-ghost {
          color: transparent;
          -webkit-text-stroke: 1.5px rgba(13, 13, 13, 0.08);
        }
        .sound-ping {
          animation: heroPing 2s var(--ease) infinite;
        }
        @keyframes heroPing {
          0% {
            transform: scale(1);
            opacity: 0.55;
          }
          100% {
            transform: scale(1.65);
            opacity: 0;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .sound-ping {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}
