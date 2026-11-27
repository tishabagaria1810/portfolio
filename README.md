# Tisha Bagaria — Portfolio

A quiet, light, editorial personal portfolio built with **Next.js 15 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS 4**, and **Lenis**.

## Running Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

To create a production build:

```bash
npm run build
npm start
```

## Sections

| # | Section | Component | Description |
|---|---------|-----------|-------------|
| — | Hero | `src/components/hero/Hero.tsx` | Full-bleed centered intro video with `mix-blend-mode: multiply`, ghost typography, sound toggle, and IntersectionObserver auto-pause. |
| 01 | About | `src/components/sections/About.tsx` | 3-column layout with résumé summary, damped pendulum 3D-flipping Developer ID card, and quick facts. |
| 02 | Skills | `src/components/sections/Skills.tsx` | Periodic table of skills with family filters, diagonal wave reveal, and sticky inspector panel. |
| 03 | Work | `src/components/sections/Work.tsx` | Expanding horizontal accordion gallery (vertical on mobile) with illustrative grayscale UI previews. |
| 04 | Contact | `src/components/sections/Contact.tsx` | Interactive letter-hop heading, copyable email with `aria-live`, social links, and footer. |

## Rebuilding the Hero Video

Requires `ffmpeg`, `ffprobe`, and `numpy`:

```bash
python scripts/build-hero-assets.py --input intro.mp4 --photo IDcard.jpeg
```

This crops and centers the subject, whitens the background, creates a seamless 10-second loop with a 0.5-second video `xfade` and sample-accurate `numpy` audio crossfade, and exports `public/hero/hero.mp4`, `public/hero/hero.webm`, `public/portrait-bust.webp`, and `public/og.jpg`.

## Brand Logos & Licences

All brand icons in `src/components/ui/TechLogo.tsx` are clean inline SVGs representing each technology's official mark and colour. Concept icons are custom thin-line SVGs.
