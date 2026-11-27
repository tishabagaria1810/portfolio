"use client";

import React, { useEffect, useRef, useState } from "react";
import { EDUCATION, PROFILE } from "@/lib/data";
import { prefersReducedMotion } from "@/lib/hooks";

export function About() {
  const [flipped, setFlipped] = useState(false);
  const cardWrapRef = useRef<HTMLDivElement | null>(null);
  const angleRef = useRef(0);
  const velRef = useRef(0);
  const lastXRef = useRef<number | null>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    let raf = 0;
    let t = 0;

    const tick = () => {
      t += 0.02;
      const idleTarget = Math.sin(t) * 1.4;
      const spring = (idleTarget - angleRef.current) * 0.06;
      velRef.current = (velRef.current + spring) * 0.88;
      angleRef.current += velRef.current;

      if (cardWrapRef.current) {
        cardWrapRef.current.style.transform = `rotate(${angleRef.current.toFixed(2)}deg)`;
      }
      raf = window.requestAnimationFrame(tick);
    };

    raf = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(raf);
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion()) return;
    if (lastXRef.current !== null) {
      const dx = e.clientX - lastXRef.current;
      velRef.current += Math.max(-3.5, Math.min(3.5, dx * 0.12));
    }
    lastXRef.current = e.clientX;
  };

  const handlePointerLeave = () => {
    lastXRef.current = null;
  };

  return (
    <section id="about" className="section-pad">
      <div className="container-page">
        <div className="rv">
          <div className="section-tag">
            <span>01</span>
            <span>—</span>
            <span>About</span>
          </div>
          <h2 className="section-heading">
            The person behind <span className="serif-accent">the code.</span>
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_320px_minmax(0,1fr)] gap-10 lg:gap-12 items-stretch">
          {/* Left column */}
          <div className="rv flex flex-col justify-between gap-8" style={{ "--i": 1 } as React.CSSProperties}>
            <div className="space-y-4">
              <p className="text-2xl md:text-[28px] font-semibold tracking-tight leading-snug text-[var(--ink)]">
                Hi, I&apos;m {PROFILE.name}.
              </p>
              <p className="text-base md:text-lg leading-relaxed text-[var(--ink-2)]">
                {PROFILE.resumeSummary}
              </p>
              <p className="text-sm md:text-base leading-relaxed text-[var(--mute)]">
                {PROFILE.resumeHighlight}
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={PROFILE.resumePath}
                download="Tisha_Bagaria_Resume.pdf"
                className="btn-pill btn-pill-primary"
              >
                Resume
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill btn-pill-secondary"
              >
                GitHub ↗
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill btn-pill-secondary"
              >
                LinkedIn ↗
              </a>
            </div>
          </div>

          {/* Centre: Hanging Lanyard ID Card */}
          <div
            className="rv flex flex-col items-center justify-start"
            style={{ "--i": 2 } as React.CSSProperties}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
          >
            <div ref={cardWrapRef} className="origin-top flex flex-col items-center">
              {/* Lanyard strap (30x56px) */}
              <div className="w-[30px] h-[56px] bg-[var(--ink)] rounded-b-sm overflow-hidden relative flex items-center justify-center">
                <div className="lanyard-marquee font-mono text-[8px] tracking-widest uppercase text-white/80 whitespace-nowrap">
                  {PROFILE.name} • {PROFILE.initials} •
                </div>
              </div>
              {/* Metal clip */}
              <div className="w-6 h-3 rounded-sm bg-gradient-to-b from-[#d4d2cd] to-[#8f8d88] border border-black/15 -mt-0.5 z-10" />

              {/* 3D Flip Card (300x404px) */}
              <button
                type="button"
                onClick={() => setFlipped((f) => !f)}
                onMouseEnter={() => setFlipped(true)}
                onMouseLeave={() => setFlipped(false)}
                aria-pressed={flipped}
                aria-label="Developer ID card. Activate to flip between front and back."
                className="id-card-perspective w-[300px] h-[404px] text-left -mt-1 focus-visible:outline-2"
              >
                <div className={`id-card-inner ${flipped ? "is-flipped" : ""}`}>
                  {/* Front */}
                  <div className="id-card-face id-card-front card-surface overflow-hidden flex flex-col justify-between">
                    <div>
                      <div className="bg-[var(--ink)] text-white px-5 py-3 flex items-center justify-between">
                        <span className="font-mono text-[10px] tracking-[0.16em] uppercase">
                          DEVELOPER ID
                        </span>
                        <span className="font-mono text-[10px] text-white/60">
                          {PROFILE.graduationYear}
                        </span>
                      </div>

                      <div className="pt-5 pb-3 flex flex-col items-center">
                        <div className="relative w-[128px] h-[156px] rounded-2xl p-[3px] bg-gradient-to-b from-[#d9d6d0] to-[#9b9892] shadow-[0_12px_28px_-10px_rgba(13,13,13,0.18)] overflow-hidden group">
                          <img
                            src={PROFILE.portraitPath}
                            alt={`Portrait of ${PROFILE.name}`}
                            className="w-full h-full object-cover rounded-[13px] transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>
                        <h3 className="mt-3 text-lg font-bold tracking-tight text-[var(--ink)]">
                          {PROFILE.name}
                        </h3>
                        <p className="text-xs text-[var(--mute)]">
                          AI, ML &amp; Full-Stack Developer
                        </p>
                      </div>
                    </div>

                    <div className="px-5 pb-4 space-y-2.5">
                      <div className="grid grid-cols-3 gap-2 text-[10px] font-mono border-t border-[var(--line)] pt-2.5">
                        <div>
                          <div className="text-[var(--faint)] uppercase">ID No.</div>
                          <div className="text-[var(--ink)] font-medium">TB-2028</div>
                        </div>
                        <div>
                          <div className="text-[var(--faint)] uppercase">Dept.</div>
                          <div className="text-[var(--ink)] font-medium">CS &amp; IT</div>
                        </div>
                        <div>
                          <div className="text-[var(--faint)] uppercase">Valid till</div>
                          <div className="text-[var(--ink)] font-medium">{PROFILE.graduationYear}</div>
                        </div>
                      </div>

                      {/* Barcode + holographic sticker */}
                      <div className="flex items-center justify-between pt-1">
                        <div className="flex items-end gap-[2px] h-5" aria-hidden="true">
                          {[2, 1, 3, 1, 2, 2, 1, 3, 1, 1, 2, 3, 1, 2, 1, 2].map((w, idx) => (
                            <span
                              key={idx}
                              className="bg-[var(--ink)]/80 h-full inline-block"
                              style={{ width: `${w}px` }}
                            />
                          ))}
                        </div>
                        <div
                          aria-hidden="true"
                          className="w-7 h-7 rounded-full bg-gradient-to-tr from-[#d8d6d0] via-[#ffffff] to-[#b5b2ac] border border-black/10"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Back */}
                  <div className="id-card-face id-card-back card-surface p-6 flex flex-col justify-between">
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--mute)] mb-3">
                        What I am
                      </div>
                      <ul className="space-y-2.5 text-xs leading-relaxed text-[var(--ink-2)]">
                        <li>• {PROFILE.role}</li>
                        <li>• {EDUCATION.degree}</li>
                        <li>• {EDUCATION.institution}</li>
                        <li>• Key projects: AERO, TrustForge AI, SignalScope, DailyHands</li>
                        <li>• Seeking internship opportunities</li>
                      </ul>
                    </div>

                    <div className="border-t border-[var(--line)] pt-3 space-y-1.5">
                      <p className="font-serif italic text-lg text-[var(--ink)]">
                        {PROFILE.name}
                      </p>
                      <p className="font-mono text-[10px] text-[var(--mute)]">
                        If found, say hello · {PROFILE.email}
                      </p>
                    </div>
                  </div>
                </div>
              </button>
            </div>
          </div>

          {/* Right column: Quick facts + paraphrase quote */}
          <div className="rv flex flex-col justify-between gap-8" style={{ "--i": 3 } as React.CSSProperties}>
            <div className="space-y-4">
              <h3 className="font-mono text-xs uppercase tracking-[0.08em] text-[var(--mute)]">
                Quick facts
              </h3>
              <dl className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
                <div className="py-3.5 flex justify-between gap-4 text-sm">
                  <dt className="text-[var(--mute)]">Location</dt>
                  <dd className="text-[var(--ink)] font-medium text-right">{PROFILE.location}</dd>
                </div>
                <div className="py-3.5 flex justify-between gap-4 text-sm">
                  <dt className="text-[var(--mute)]">Education</dt>
                  <dd className="text-[var(--ink)] font-medium text-right">
                    B.E. CS &amp; IT, {EDUCATION.institution}
                  </dd>
                </div>
                <div className="py-3.5 flex justify-between gap-4 text-sm">
                  <dt className="text-[var(--mute)]">Graduation</dt>
                  <dd className="text-[var(--ink)] font-medium text-right">{PROFILE.graduationYear}</dd>
                </div>
                <div className="py-3.5 flex justify-between gap-4 text-sm">
                  <dt className="text-[var(--mute)]">Email</dt>
                  <dd className="text-[var(--ink)] font-medium text-right break-all">
                    {PROFILE.email}
                  </dd>
                </div>
              </dl>
            </div>

            <blockquote className="border-l-2 border-[var(--ink)] pl-4 text-sm md:text-base italic text-[var(--ink-2)] leading-relaxed">
              &ldquo;{PROFILE.quote}&rdquo;
            </blockquote>
          </div>
        </div>
      </div>

      <style jsx>{`
        .lanyard-marquee {
          writing-mode: vertical-rl;
          animation: lanyardScroll 6s linear infinite;
        }
        @keyframes lanyardScroll {
          0% {
            transform: translateY(-20%);
          }
          100% {
            transform: translateY(20%);
          }
        }
        .id-card-perspective {
          perspective: 1100px;
        }
        .id-card-inner {
          position: relative;
          width: 100%;
          height: 100%;
          transform-style: preserve-3d;
          transition: transform 0.7s var(--ease);
        }
        .id-card-inner.is-flipped {
          transform: rotateY(180deg);
        }
        .id-card-face {
          position: absolute;
          inset: 0;
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
        }
        .id-card-back {
          transform: rotateY(180deg);
        }
        @media (prefers-reduced-motion: reduce) {
          .lanyard-marquee {
            animation: none;
          }
          .id-card-inner {
            transition: none;
          }
        }
      `}</style>
    </section>
  );
}
