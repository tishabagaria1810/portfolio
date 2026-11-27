"use client";

import React, { useEffect, useRef, useState } from "react";
import { NAV, PROFILE } from "@/lib/data";
import { useScrollProgress } from "@/lib/hooks";
import { scrollToTarget } from "@/lib/scroll";

export function Navigation() {
  const progress = useScrollProgress();
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [indicator, setIndicator] = useState({ left: 0, width: 0, visible: false });

  const pillRef = useRef<HTMLDivElement | null>(null);
  const linkRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = NAV.map((n) => n.id);
    const els = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!els.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const btn = linkRefs.current[activeId];
    const pill = pillRef.current;
    if (!btn || !pill) {
      setIndicator((prev) => ({ ...prev, visible: false }));
      return;
    }
    const pillRect = pill.getBoundingClientRect();
    const btnRect = btn.getBoundingClientRect();
    setIndicator({
      left: btnRect.left - pillRect.left,
      width: btnRect.width,
      visible: true,
    });
  }, [activeId, scrolled]);

  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  return (
    <>
      <div
        className="fixed top-0 left-0 right-0 h-[2px] z-50 pointer-events-none"
        aria-hidden="true"
      >
        <div
          className="h-full bg-[var(--ink)] origin-left"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      <header className="fixed top-0 left-0 right-0 z-40 pointer-events-none">
        <div className="container-page flex items-center justify-between py-4 md:py-5">
          {/* Left: initials mark + full name */}
          <button
            type="button"
            onClick={() => scrollToTarget("top")}
            className="pointer-events-auto inline-flex items-center gap-3 group"
            aria-label={`${PROFILE.name} — Back to top`}
          >
            <span
              className={`nav-initials w-10 h-10 rounded-full inline-flex items-center justify-center text-xs font-mono font-medium tracking-wider transition-all duration-500 ${
                scrolled
                  ? "bg-[var(--ink)] text-white"
                  : "border border-[var(--line)] bg-[var(--paper)]/80 text-[var(--ink)]"
              }`}
            >
              {PROFILE.initials}
            </span>
            <span
              className={`text-sm font-medium tracking-tight transition-all duration-500 ${
                scrolled
                  ? "opacity-0 -translate-x-2 pointer-events-none"
                  : "opacity-100 translate-x-0"
              }`}
            >
              {PROFILE.name}
            </span>
          </button>

          {/* Desktop nav pill */}
          <nav
            aria-label="Primary"
            ref={pillRef}
            className={`pointer-events-auto hidden md:inline-flex items-center relative rounded-full p-1.5 transition-all duration-500 ${
              scrolled
                ? "bg-white/75 backdrop-blur-md shadow-[inset_0_0_0_1px_var(--line),0_8px_24px_-12px_rgba(13,13,13,0.12)]"
                : "bg-transparent"
            }`}
          >
            {indicator.visible && (
              <span
                aria-hidden="true"
                className="absolute top-1.5 bottom-1.5 rounded-full bg-[var(--ink)] transition-all duration-500"
                style={{
                  left: indicator.left,
                  width: indicator.width,
                  transitionTimingFunction: "var(--ease)",
                }}
              />
            )}
            {NAV.map((item) => {
              const isActive = activeId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  ref={(el) => {
                    linkRefs.current[item.id] = el;
                  }}
                  onClick={() => scrollToTarget(item.id)}
                  className={`relative z-10 px-4 py-1.5 text-sm font-medium rounded-full transition-colors duration-300 ${
                    isActive
                      ? "text-white"
                      : "text-[var(--ink-2)] hover:text-[var(--ink)]"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Mobile Menu pill */}
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-overlay"
            className="pointer-events-auto md:hidden rounded-full px-4 py-2 text-xs font-mono uppercase tracking-wider bg-white/85 backdrop-blur-md shadow-[inset_0_0_0_1px_var(--line)]"
          >
            {menuOpen ? "Close" : "Menu"}
          </button>
        </div>
      </header>

      {/* Mobile full-screen paper overlay */}
      <div
        id="mobile-nav-overlay"
        aria-hidden={!menuOpen}
        className={`mobile-overlay fixed inset-0 z-30 bg-[var(--paper)] flex flex-col justify-center px-[var(--gutter)] md:hidden ${
          menuOpen ? "is-open pointer-events-auto" : "pointer-events-none"
        }`}
      >
        <nav aria-label="Mobile" className="flex flex-col gap-5">
          {NAV.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setMenuOpen(false);
                scrollToTarget(item.id);
              }}
              style={{ transitionDelay: menuOpen ? `${idx * 65 + 120}ms` : "0ms" }}
              className={`mobile-link text-left flex items-baseline gap-4 transition-all duration-500 ${
                menuOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
            >
              <span className="font-mono text-xs text-[var(--mute)]">{item.index}</span>
              <span className="text-4xl font-bold tracking-tight text-[var(--ink)]">
                {item.label}
              </span>
            </button>
          ))}
        </nav>
      </div>

      <style jsx>{`
        .nav-initials {
          transition-timing-function: var(--ease);
        }
        button:hover .nav-initials {
          transform: rotate(360deg);
        }
        .mobile-overlay {
          clip-path: circle(0% at calc(100% - 40px) 36px);
          transition: clip-path 0.65s var(--ease);
        }
        .mobile-overlay.is-open {
          clip-path: circle(150% at calc(100% - 40px) 36px);
        }
        @media (prefers-reduced-motion: reduce) {
          button:hover .nav-initials {
            transform: none;
          }
          .mobile-overlay {
            transition: none;
          }
        }
      `}</style>
    </>
  );
}
