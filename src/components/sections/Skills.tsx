"use client";

import React, { useState } from "react";
import { SKILL_FAMILIES, SKILL_GROUPS, type SkillItem } from "@/lib/data";
import { useInView } from "@/lib/hooks";
import { getBrandColor, TechLogo } from "@/components/ui/TechLogo";

const FAMILY_TINTS: Record<string, string> = {
  Frontend: "bg-[#f3f6fb] border-[#d6e2f5]",
  Backend: "bg-[#f2f8f4] border-[#cfe8d7]",
  "AI/ML": "bg-[#f7f3fb] border-[#e1d4f2]",
  Databases: "bg-[#fbf6ef] border-[#f0dfc6]",
  "Core Concepts": "bg-[#f2f7f8] border-[#cde3e7]",
  "Soft Skills": "bg-[#faf3f4] border-[#eed4d7]",
};

export function Skills() {
  const [activeFamily, setActiveFamily] = useState<string>("All");
  const [selected, setSelected] = useState<SkillItem>(SKILL_GROUPS[5]); // Python default
  const { ref, inView } = useInView({ threshold: 0.1 });

  const brandColor = getBrandColor(selected.name);
  const visibleSkills =
    activeFamily === "All"
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((s) => s.family === activeFamily);

  const handleFamilyChange = (family: string) => {
    setActiveFamily(family);
    if (family !== "All") {
      const firstMatch = SKILL_GROUPS.find((s) => s.family === family);
      if (firstMatch) setSelected(firstMatch);
    }
  };

  return (
    <section id="skills" className="section-pad">
      <div className="container-page">
        <div className="rv">
          <div className="section-tag">
            <span>02</span>
            <span>—</span>
            <span>Skills</span>
          </div>
          <h2 className="section-heading">
            The periodic table of <span className="serif-accent">my stack.</span>
          </h2>
        </div>

        {/* Family filter chips */}
        <div className="rv mt-10 flex flex-wrap gap-2" style={{ "--i": 1 } as React.CSSProperties}>
          {SKILL_FAMILIES.map((family) => {
            const active = activeFamily === family;
            return (
              <button
                key={family}
                type="button"
                onClick={() => handleFamilyChange(family)}
                aria-pressed={active}
                className={`rounded-full px-4 py-1.5 text-xs font-mono uppercase tracking-wider transition-all duration-300 ${
                  active
                    ? "bg-[var(--ink)] text-white"
                    : "bg-white text-[var(--ink-2)] shadow-[inset_0_0_0_1px_var(--line)] hover:bg-[var(--soft)]"
                }`}
              >
                {family}
              </button>
            );
          })}
        </div>

        <div
          ref={ref}
          className="mt-10 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_320px] gap-8 items-start"
        >
          {/* 8-col desktop / 4-col mobile periodic grid */}
          <div className="grid grid-cols-4 md:grid-cols-8 gap-2.5">
            {visibleSkills.map((skill, idx) => {
              const row = Math.floor(idx / 8);
              const col = idx % 8;
              const delay = (row + col) * 40;
              const isSelected = selected.id === skill.id;

              return (
                <button
                  key={skill.id}
                  type="button"
                  onMouseEnter={() => setSelected(skill)}
                  onFocus={() => setSelected(skill)}
                  onClick={() => setSelected(skill)}
                  style={{
                    transitionDelay: inView ? `${delay}ms` : "0ms",
                  }}
                  className={`skill-tile aspect-square rounded-2xl p-2.5 flex flex-col justify-between text-left transition-all duration-500 border ${
                    inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                  } ${
                    isSelected
                      ? "bg-[var(--ink)] text-white border-[var(--ink)] shadow-[0_14px_32px_-12px_rgba(13,13,13,0.28)]"
                      : `${FAMILY_TINTS[skill.family] ?? "bg-white border-[var(--line)]"} text-[var(--ink)] hover:border-[var(--ink)]/40`
                  }`}
                >
                  <span
                    className={`font-mono text-[10px] leading-none ${
                      isSelected ? "text-white/60" : "text-[var(--mute)]"
                    }`}
                  >
                    {String(skill.number).padStart(2, "0")}
                  </span>
                  <span className="text-lg md:text-xl font-bold tracking-tight leading-none">
                    {skill.symbol}
                  </span>
                  <span
                    className={`text-[10px] leading-tight truncate w-full ${
                      isSelected ? "text-white/80" : "text-[var(--ink-2)]"
                    }`}
                  >
                    {skill.name}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Sticky 320px Inspector Panel */}
          <aside className="card-surface p-7 lg:sticky lg:top-24 flex flex-col items-center text-center">
            <div
              key={selected.id}
              className="inspector-pop relative w-[150px] h-[150px] rounded-3xl flex items-center justify-center bg-[var(--paper)]"
              style={
                brandColor
                  ? { boxShadow: `0 18px 42px -18px ${brandColor}55` }
                  : undefined
              }
            >
              <TechLogo name={selected.name} size={84} />
            </div>

            <div className="mt-6 space-y-1.5">
              <div className="font-mono text-[11px] uppercase tracking-widest text-[var(--mute)]">
                {String(selected.number).padStart(2, "0")} · {selected.family}
              </div>
              <h3 className="text-2xl font-bold tracking-tight text-[var(--ink)]">
                {selected.name}
              </h3>
            </div>

            <div className="mt-6 w-full border-t border-[var(--line)] pt-5 text-left">
              <div className="font-mono text-[10px] uppercase tracking-widest text-[var(--mute)] mb-2.5">
                Used in projects
              </div>
              {selected.projects.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {selected.projects.map((proj) => (
                    <span
                      key={proj}
                      className="rounded-full px-3 py-1 text-xs bg-[var(--paper)] text-[var(--ink)]"
                    >
                      {proj}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-[var(--mute)]">
                  Core foundation across coursework &amp; practice.
                </p>
              )}
            </div>
          </aside>
        </div>
      </div>

      <style jsx>{`
        .inspector-pop {
          animation: popIn 0.35s var(--ease);
        }
        @keyframes popIn {
          0% {
            transform: scale(0.88);
            opacity: 0.4;
          }
          100% {
            transform: scale(1);
            opacity: 1;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .inspector-pop {
            animation: none;
          }
          .skill-tile {
            transition: none !important;
          }
        }
      `}</style>
    </section>
  );
}
