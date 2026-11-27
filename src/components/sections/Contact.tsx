"use client";

import React, { useState } from "react";
import { PROFILE } from "@/lib/data";
import { scrollToTarget } from "@/lib/scroll";

function HoppingLine({ text }: { text: string }) {
  return (
    <span className="block">
      {text.split("").map((char, idx) => (
        <span
          key={idx}
          className="hop-char inline-block"
          aria-hidden={char === " " ? undefined : undefined}
        >
          {char === " " ? "\u00A0" : char}
        </span>
      ))}
    </span>
  );
}

export function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback ignored
    }
  };

  return (
    <section id="contact" className="section-pad pb-12">
      <div className="container-page">
        <div className="rv">
          <div className="section-tag">
            <span>04</span>
            <span>—</span>
            <span>Contact</span>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <h2 className="text-[clamp(42px,7vw,96px)] font-bold tracking-[-0.045em] leading-[0.95] text-[var(--ink)]">
              <HoppingLine text="Let's build" />
              <span className="font-serif italic font-normal text-[var(--mute)]">
                <HoppingLine text="something together." />
              </span>
            </h2>

            {/* Spinning circular "say hello" badge */}
            <div
              aria-hidden="true"
              className="say-hello-badge w-24 h-24 shrink-0 self-start md:self-end"
            >
              <svg viewBox="0 0 100 100" className="w-full h-full">
                <defs>
                  <path
                    id="sayHelloCircle"
                    d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                  />
                </defs>
                <text className="fill-[var(--mute)] font-mono text-[9.5px] uppercase tracking-[0.22em]">
                  <textPath href="#sayHelloCircle">
                    SAY HELLO • SAY HELLO •
                  </textPath>
                </text>
              </svg>
            </div>
          </div>
        </div>

        <div className="rv mt-14 flex flex-col gap-8" style={{ "--i": 1 } as React.CSSProperties}>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={`mailto:${PROFILE.email}`}
              className="text-2xl sm:text-3xl md:text-5xl font-semibold tracking-tight underline decoration-[var(--line)] underline-offset-8 hover:decoration-[var(--ink)] transition-colors break-all"
            >
              {PROFILE.email}
            </a>

            <button
              type="button"
              onClick={copyEmail}
              className="btn-pill btn-pill-secondary text-xs font-mono"
            >
              {copied ? "Copied ✓" : "Copy"}
            </button>
            <span className="sr-only" aria-live="polite">
              {copied ? "Email address copied to clipboard" : ""}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a href={PROFILE.phoneHref} className="btn-pill btn-pill-secondary">
              {PROFILE.phone}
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

        <footer className="mt-24 pt-8 border-t border-[var(--line)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs font-mono text-[var(--mute)]">
          <span>
            © {new Date().getFullYear()} {PROFILE.name}
          </span>
          <button
            type="button"
            onClick={() => scrollToTarget("top")}
            className="hover:text-[var(--ink)] transition-colors"
          >
            Back to top ↑
          </button>
          <span>Built with Next.js</span>
        </footer>
      </div>

      <style jsx>{`
        .hop-char {
          transition: transform 0.28s var(--ease);
        }
        .hop-char:hover {
          transform: translateY(-8px);
        }
        .say-hello-badge {
          animation: spinSlow 16s linear infinite;
        }
        @keyframes spinSlow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .hop-char:hover {
            transform: none;
          }
          .say-hello-badge {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}
