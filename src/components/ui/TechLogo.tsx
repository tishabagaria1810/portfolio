import React from "react";

interface BrandSpec {
  color: string;
  svg: React.ReactNode;
}

const BRAND_MAP: Record<string, BrandSpec> = {
  HTML: {
    color: "#E34F26",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M4 3l1.5 16.5L12 21.5l6.5-2L20 3H4z" fill="#E34F26" />
        <path d="M12 4.5v15.4l5.2-1.6L18.4 4.5H12z" fill="#EF652A" />
        <path d="M7.5 8h9l-.3 2.5H9.8l.2 2.2h6l-.5 5-3.5 1-3.5-1-.2-2.5h2.2l.1 1.1 1.4.4 1.4-.4.2-1.8H8L7.5 8z" fill="#fff" />
      </svg>
    ),
  },
  CSS: {
    color: "#1572B6",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M4 3l1.5 16.5L12 21.5l6.5-2L20 3H4z" fill="#1572B6" />
        <path d="M12 4.5v15.4l5.2-1.6L18.4 4.5H12z" fill="#33A9DC" />
        <path d="M7.5 8h9l-.3 2.5H12l3.8 1.5-.4 4.7-3.4 1-3.4-1-.2-2.2h2.1l.1 1 1.4.4 1.4-.4.2-1.7H8.1L7.5 8z" fill="#fff" />
      </svg>
    ),
  },
  JavaScript: {
    color: "#F7DF1E",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="3" fill="#F7DF1E" />
        <path d="M12.5 17.5c0 1.4-.8 2.2-2.1 2.2-1 0-1.7-.5-2.1-1.2l1.4-.9c.2.4.4.7.8.7.4 0 .6-.2.6-.9v-5.1h1.4v5.2zm2.2.7c.4.7 1.1 1.1 2.1 1.1 1.3 0 2.2-.7 2.2-1.9 0-1-.6-1.5-1.7-2l-.6-.3c-.6-.3-.9-.5-.9-.9 0-.4.3-.7.8-.7.5 0 .8.2 1.1.7l1.2-.8c-.5-.8-1.2-1.2-2.3-1.2-1.3 0-2.1.8-2.1 1.9 0 1 .6 1.5 1.7 2l.6.3c.7.3 1 .5 1 1 0 .4-.4.7-1 .7-.7 0-1.2-.3-1.5-.9l-1.3.9z" fill="#0d0d0d" />
      </svg>
    ),
  },
  "React.js": {
    color: "#61DAFB",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="2.1" fill="#61DAFB" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#61DAFB" strokeWidth="1.4" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" stroke="#61DAFB" strokeWidth="1.4" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" stroke="#61DAFB" strokeWidth="1.4" />
      </svg>
    ),
  },
  Bootstrap: {
    color: "#7952B3",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="2" y="3" width="20" height="18" rx="4" fill="#7952B3" />
        <path d="M9 7.5h4.2c1.6 0 2.6.8 2.6 2.1 0 .9-.5 1.6-1.3 1.9 1 .3 1.6 1 1.6 2.1 0 1.5-1.1 2.4-2.9 2.4H9V7.5zm2.1 3.4h1.8c.7 0 1.1-.4 1.1-1s-.4-1-1.1-1h-1.8v2zm0 3.7h2c.8 0 1.2-.4 1.2-1.1s-.4-1.1-1.2-1.1h-2v2.2z" fill="#fff" />
      </svg>
    ),
  },
  Python: {
    color: "#3776AB",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M11.9 2C7.8 2 8.1 3.8 8.1 3.8l.1 1.9h3.9v.6H6.5S4 6 4 9.8s2.2 3.7 2.2 3.7h1.3v-1.8s-.1-2.2 2.2-2.2h3.8s2.1 0 2.1-2V4.1S16 2 11.9 2zm-1.8 1.2c.4 0 .7.3.7.7s-.3.7-.7.7-.7-.3-.7-.7.3-.7.7-.7z" fill="#3776AB" />
        <path d="M12.1 22c4.1 0 3.8-1.8 3.8-1.8l-.1-1.9h-3.9v-.6h5.6s2.5.3 2.5-3.5-2.2-3.7-2.2-3.7h-1.3v1.8s.1 2.2-2.2 2.2h-3.8s-2.1 0-2.1 2v3.4S8 22 12.1 22zm1.8-1.2c-.4 0-.7-.3-.7-.7s.3-.7.7-.7.7.3.7.7-.3.7-.7.7z" fill="#FFD43B" />
      </svg>
    ),
  },
  Flask: {
    color: "#0d0d0d",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M9 3h6M10 3v5.5L5.2 17.8A2 2 0 007 20.5h10a2 2 0 001.8-2.7L14 8.5V3" stroke="#0d0d0d" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M7.5 15.5h9" stroke="#0d0d0d" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  Django: {
    color: "#092E20",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="4" fill="#092E20" />
        <text x="12" y="16" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="700" fontFamily="monospace">dj</text>
      </svg>
    ),
  },
  FastAPI: {
    color: "#009688",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="10" fill="#009688" />
        <path d="M12.8 6L7.5 13h4l-.7 5 5.7-7h-4l.3-5z" fill="#fff" />
      </svg>
    ),
  },
  "Node.js": {
    color: "#339933",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 2l8.5 4.9v9.8L12 21.6l-8.5-4.9V6.9L12 2z" fill="#339933" />
        <path d="M12 7.5l4.2 2.4v4.8L12 17.1l-4.2-2.4V9.9L12 7.5z" fill="#fff" fillOpacity="0.22" />
      </svg>
    ),
  },
  "Express.js": {
    color: "#0d0d0d",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="2" y="4" width="20" height="16" rx="3" stroke="#0d0d0d" strokeWidth="1.6" />
        <text x="12" y="15" textAnchor="middle" fill="#0d0d0d" fontSize="8.5" fontWeight="700" fontFamily="monospace">ex</text>
      </svg>
    ),
  },
  Pandas: {
    color: "#150458",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="6" y="4" width="2.4" height="7" fill="#150458" />
        <rect x="6" y="13" width="2.4" height="7" fill="#150458" />
        <rect x="10.8" y="3" width="2.4" height="18" fill="#E70488" />
        <rect x="15.6" y="4" width="2.4" height="7" fill="#FFCA00" />
        <rect x="15.6" y="13" width="2.4" height="7" fill="#150458" />
      </svg>
    ),
  },
  MySQL: {
    color: "#4479A1",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <ellipse cx="12" cy="6.5" rx="7.5" ry="3" stroke="#4479A1" strokeWidth="1.7" />
        <path d="M4.5 6.5v11c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-11" stroke="#4479A1" strokeWidth="1.7" />
        <path d="M4.5 12c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3" stroke="#F29111" strokeWidth="1.5" />
      </svg>
    ),
  },
  MongoDB: {
    color: "#47A248",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 2.5C12 2.5 7 7.8 7 13.2c0 3.6 2.2 6.2 5 7.3 2.8-1.1 5-3.7 5-7.3C17 7.8 12 2.5 12 2.5z" fill="#47A248" />
        <path d="M12 6.5v14.8" stroke="#fff" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    ),
  },
  SQLite: {
    color: "#003B57",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="4" y="3" width="16" height="18" rx="3" fill="#003B57" />
        <path d="M7.5 8.5h9M7.5 12h9M7.5 15.5h5.5" stroke="#47A2D6" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    ),
  },
};

const CONCEPT_MAP: Record<string, React.ReactNode> = {
  "Machine Learning": (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <circle cx="5" cy="7" r="2" />
      <circle cx="5" cy="17" r="2" />
      <circle cx="12" cy="12" r="2.2" />
      <circle cx="19" cy="7" r="2" />
      <circle cx="19" cy="17" r="2" />
      <path d="M7 8l3.2 2.8M7 16l3.2-2.8M13.8 10.8L17 8M13.8 13.2L17 16" />
    </svg>
  ),
  "Data Preprocessing": (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M4 5h16l-6 7v6l-4 2v-8L4 5z" strokeLinejoin="round" />
    </svg>
  ),
  "Model Training": (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M4 18l5-6 4 3 7-9" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M16 6h4v4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  "Model Evaluation": (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <circle cx="12" cy="12" r="8.5" />
      <path d="M8.5 12.5l2.5 2.5 4.5-5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  "Object-Oriented Programming": (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <rect x="3.5" y="3.5" width="7" height="7" rx="1.5" />
      <rect x="13.5" y="13.5" width="7" height="7" rx="1.5" />
      <path d="M10.5 7h3a3 3 0 013 3v3.5" strokeLinecap="round" />
    </svg>
  ),
  "Data Structures and Algorithms": (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <circle cx="12" cy="5" r="2" />
      <circle cx="6.5" cy="13" r="2" />
      <circle cx="17.5" cy="13" r="2" />
      <circle cx="12" cy="19.5" r="2" />
      <path d="M10.8 6.6L7.7 11.4M13.2 6.6l3.1 4.8M7.9 14.5l2.7 3.5M16.1 14.5l-2.7 3.5" />
    </svg>
  ),
  DBMS: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <ellipse cx="12" cy="6" rx="7" ry="2.5" />
      <path d="M5 6v12c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5V6" />
      <path d="M5 12c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5" />
    </svg>
  ),
  "REST APIs": (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M7 8l-4 4 4 4M17 8l4 4-4 4M14 5l-4 14" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
};

const DEFAULT_CONCEPT = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
    <circle cx="12" cy="12" r="8" />
    <path d="M12 8v4l2.5 2.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export function isBrand(name: string): boolean {
  return name in BRAND_MAP;
}

export function getBrandColor(name: string): string | null {
  return BRAND_MAP[name]?.color ?? null;
}

export function TechLogo({
  name,
  size = 24,
  className = "",
}: {
  name: string;
  size?: number;
  className?: string;
}) {
  const brand = BRAND_MAP[name];
  const node = brand ? brand.svg : (CONCEPT_MAP[name] ?? DEFAULT_CONCEPT);
  return (
    <span
      className={`inline-flex items-center justify-center shrink-0 ${className}`}
      style={{ width: size, height: size }}
    >
      {node}
    </span>
  );
}
