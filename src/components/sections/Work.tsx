"use client";

import React, { useState } from "react";
import { PROJECTS, type ProjectItem } from "@/lib/data";
import { TechLogo } from "@/components/ui/TechLogo";

function IllustrativeUI({ project }: { project: ProjectItem }) {
  return (
    <div className="relative h-full min-h-[220px] rounded-2xl bg-[var(--paper)] border border-[var(--line)] p-4 flex flex-col justify-between overflow-hidden select-none">
      <div className="flex items-center justify-between border-b border-[var(--line)] pb-2.5">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-[var(--ink)]/25" />
          <span className="w-2 h-2 rounded-full bg-[var(--ink)]/25" />
          <span className="w-2 h-2 rounded-full bg-[var(--ink)]/25" />
        </div>
        <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--mute)]">
          Illustrative UI
        </span>
      </div>

      {project.id === "aero" && (
        <div className="my-auto space-y-3 py-3">
          <div className="flex items-end gap-2 h-24 px-2">
            {[38, 62, 54, 82, 74, 95, 68, 88].map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-t-md bg-[var(--ink)]/15"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
          <div className="flex justify-between font-mono text-[10px] text-[var(--mute)] px-2">
            <span>80% Train</span>
            <span>17,379 rows</span>
            <span>20% Test</span>
          </div>
        </div>
      )}

      {project.id === "trustforge" && (
        <div className="my-auto grid grid-cols-2 gap-2 py-3">
          {["Banking", "Recruitment", "Deepfake", "APK", "Romance", "Voice"].map((m) => (
            <div
              key={m}
              className="rounded-xl bg-white p-2.5 border border-[var(--line)] flex items-center justify-between"
            >
              <span className="text-[11px] font-medium text-[var(--ink)]">{m}</span>
              <span className="w-2 h-2 rounded-full bg-[var(--ink)]/50" />
            </div>
          ))}
        </div>
      )}

      {project.id === "signalscope" && (
        <div className="my-auto space-y-2 py-3">
          {["01 Pre-process", "02 Visual Analysis", "03 Signal Extract", "04 Calibration", "05 Localization"].map(
            (stage, idx) => (
              <div key={stage} className="flex items-center gap-2.5">
                <span className="font-mono text-[10px] text-[var(--mute)] w-28 truncate">
                  {stage}
                </span>
                <div className="flex-1 h-2 rounded-full bg-white overflow-hidden border border-[var(--line)]">
                  <div
                    className="h-full bg-[var(--ink)]/35 rounded-full"
                    style={{ width: `${92 - idx * 10}%` }}
                  />
                </div>
              </div>
            )
          )}
        </div>
      )}

      {project.id === "dailyhands" && (
        <div className="my-auto space-y-2.5 py-3">
          <div className="rounded-xl bg-white p-3 border border-[var(--line)] flex items-center justify-between">
            <span className="text-xs font-medium text-[var(--ink)]">Location Match</span>
            <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-[var(--paper)]">
              Active
            </span>
          </div>
          <div className="rounded-xl bg-white p-3 border border-[var(--line)] flex items-center justify-between">
            <span className="text-xs font-medium text-[var(--ink)]">OTP Verification</span>
            <span className="font-mono text-[10px] tracking-widest text-[var(--mute)]">
              ••••
            </span>
          </div>
        </div>
      )}

      <div className="font-mono text-[10px] text-[var(--faint)] truncate">
        {project.title} — {project.kicker}
      </div>
    </div>
  );
}

export function Work() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section id="work" className="section-pad">
      <div className="container-page">
        <div className="rv">
          <div className="section-tag">
            <span>03</span>
            <span>—</span>
            <span>Selected work</span>
          </div>
          <h2 className="section-heading">
            Things I&apos;ve <span className="serif-accent">built.</span>
          </h2>
        </div>

        {/* Desktop horizontal expanding accordion / Mobile vertical accordion */}
        <div className="rv mt-12 flex flex-col lg:flex-row gap-3 lg:h-[min(78svh,600px)]" style={{ "--i": 1 } as React.CSSProperties}>
          {PROJECTS.map((project, idx) => {
            const isOpen = activeIndex === idx;
            return (
              <article
                key={project.id}
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => setActiveIndex(idx)}
                className={`work-panel card-surface overflow-hidden transition-all duration-700 cursor-pointer ${
                  isOpen
                    ? "lg:flex-[8] card-surface-active cursor-default"
                    : "lg:flex-[1] hover:bg-white/90"
                }`}
              >
                {!isOpen ? (
                  /* Folded spine */
                  <button
                    type="button"
                    onFocus={() => setActiveIndex(idx)}
                    aria-expanded={false}
                    aria-label={`Open project ${project.title}`}
                    className="w-full h-full p-5 flex lg:flex-col items-center justify-between text-left"
                  >
                    <span className="font-mono text-xs text-[var(--mute)]">
                      {project.index}
                    </span>
                    <span className="lg:spine-title font-semibold text-base tracking-tight text-[var(--ink)]">
                      {project.title}
                    </span>
                    <span
                      aria-hidden="true"
                      className="spine-plus w-8 h-8 rounded-full border border-[var(--line)] inline-flex items-center justify-center text-sm text-[var(--ink)] transition-transform duration-300"
                    >
                      +
                    </span>
                  </button>
                ) : (
                  /* Open panel */
                  <div className="h-full p-6 md:p-9 grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-6 md:gap-8 items-stretch">
                    <div className="flex flex-col justify-between gap-5">
                      <div>
                        <div className="font-mono text-xs uppercase tracking-wider text-[var(--mute)]">
                          {project.index} · {project.kicker}
                        </div>
                        <h3 className="mt-2 text-2xl md:text-4xl font-bold tracking-tight text-[var(--ink)]">
                          {project.title}
                        </h3>
                        <p className="mt-3 text-sm md:text-base leading-relaxed text-[var(--ink-2)]">
                          {project.description}
                        </p>

                        <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 text-xs md:text-sm text-[var(--ink-2)]">
                          {project.features.map((feat) => (
                            <li key={feat} className="flex items-start gap-2">
                              <span className="text-[var(--mute)] mt-0.5">—</span>
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-[var(--line)]">
                        <div className="flex flex-wrap gap-2">
                          {project.tech.map((t) => (
                            <span
                              key={t}
                              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs bg-[var(--paper)] text-[var(--ink)]"
                            >
                              <TechLogo name={t} size={14} />
                              <span>{t}</span>
                            </span>
                          ))}
                        </div>

                        {project.github && (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="btn-pill btn-pill-primary text-xs px-4 py-2"
                          >
                            View on GitHub ↗
                          </a>
                        )}
                      </div>
                    </div>

                    <div className="ui-wipe">
                      <IllustrativeUI project={project} />
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>

      <style jsx>{`
        .work-panel {
          transition-timing-function: var(--ease);
        }
        @media (min-width: 1024px) {
          .spine-title {
            writing-mode: vertical-rl;
            transform: rotate(180deg);
          }
        }
        button:hover .spine-plus {
          transform: rotate(90deg);
        }
        .ui-wipe {
          animation: wipeIn 0.65s var(--ease);
        }
        @keyframes wipeIn {
          0% {
            clip-path: inset(0 0 100% 0);
          }
          100% {
            clip-path: inset(0 0 0% 0);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .ui-wipe,
          .work-panel {
            animation: none;
            transition: none;
          }
        }
      `}</style>
    </section>
  );
}
