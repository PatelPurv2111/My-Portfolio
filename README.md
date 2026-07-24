# Purv Patel — Portfolio

A modern, animated personal portfolio built with **React + Vite + Tailwind CSS v4 + Framer Motion**,
using OriginKit-style animated components (aurora background, word-by-word blur-in text, spotlight
cards, magnetic buttons, count-ups, infinite marquee) and a hand-built 3D constellation globe.

## Run it

```bash
npm install       # first time only
npm run dev       # start dev server → http://localhost:5173
```

## Build & deploy

```bash
npm run build     # outputs static site to dist/
```

Deploy the `dist/` folder (or connect the repo) to any static host:
- **Vercel / Netlify / Cloudflare Pages** — framework preset "Vite", build `npm run build`, output `dist`.
- **GitHub Pages** — push, then serve `dist/` (or use a Pages action).

`npm run build:single` produces one self-contained `dist/index.html` with everything inlined.

## Résumé
The "Download Résumé" buttons link to `Purv_Patel_Resume.pdf`, served from `public/`
(already added). Replace `public/Purv_Patel_Resume.pdf` to update it.

## Project structure
```
index.html                 Vite entry
src/
├─ main.jsx                 React bootstrap
├─ index.css                Tailwind + theme tokens + aurora/marquee CSS
├─ App.jsx                  page layout + all sections
├─ data.js                  all résumé content (edit text here)
├─ lib/useTheme.js          light/dark toggle (persisted)
└─ components/
   ├─ primitives.jsx        Reveal, BlurText, SpotlightCard, Magnetic, CountUp, Aurora, Marquee
   └─ Globe.jsx             3D constellation globe (canvas)
```

## Customize
- **Text / content** → edit `src/data.js`.
- **Colors / fonts** → the `:root` tokens and `@theme` block at the top of `src/index.css`.
- **Add a project** → add an entry to the `WORK` array in `src/data.js`.
- **Sections / layout** → `src/App.jsx`.

Fully theme-aware (light default + dark toggle) and respects `prefers-reduced-motion`.
