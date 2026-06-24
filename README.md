# The Engineer's Journey — AI Engineer Portfolio

A cinematic, single-page portfolio with a Japanese-design-influenced atmosphere system.
Built with Next.js 14 (App Router), TypeScript, Tailwind CSS, Framer Motion, and Lenis.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Atmosphere system

On every visit a fullscreen overlay asks the visitor to choose one of four seasons —
Spring 春 (Kyoto in bloom, drifting petals), Summer 夏 (fireflies after dusk, dark theme),
Autumn 秋 (maple leaves, amber light), Winter 冬 (first snowfall, pale ridges).
The choice swaps CSS variables (`data-atmosphere` on `<html>`), the browser theme-color,
hero scenery, and canvas particles. The last choice is remembered in `localStorage`
(pre-applied and highlighted in the chooser) and can be changed from the floating control
(bottom-right). Content never changes — only atmosphere.

## Content

Almost all copy lives in `src/lib/content.ts` — about fields, bio, philosophy cards,
skills, projects + case studies, journey milestones, contact email, and social links.
The display name is set directly in `src/components/sections/Hero.tsx`,
`src/components/layout/Navigation.tsx`, and `src/components/sections/Contact.tsx`, and
page metadata (title/description) lives in `src/app/layout.tsx`.

## Structure

```
src/
  app/            layout, page, globals (atmosphere variables live here)
  lib/            atmospheres.ts (theme meta) · content.ts (all copy)
  components/
    providers/    atmosphere state · Lenis smooth scroll · custom cursor
    atmosphere/   season chooser overlay · floating switcher · backdrop · canvas particles
    layout/       navigation · section shell + reveal
    sections/     hero (+ SVG scenes) · about · philosophy · skills · projects (+ modal)
                  · journey · contact
```

## Notes

- All motion respects `prefers-reduced-motion` (Lenis, parallax, particles, and the
  custom cursor disable themselves).
- No raster assets — scenery is inline SVG + canvas, so it stays sharp and fast.
- Japanese glyphs are subset via `next/font` (`text:` option), so the JP serif adds
  almost nothing to the bundle.
