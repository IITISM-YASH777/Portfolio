# Yash Saxena — Portfolio

Ultra-dark, neon-accented single-page portfolio built with Vite + React + TypeScript.
**Environmental Engineer × Applied AI.**

## Stack

| Layer | Technology |
| --- | --- |
| Framework | React 18 + TypeScript (strict) on Vite 5 |
| Styling | Tailwind CSS with custom neon utilities & keyframes |
| Micro-interactions | Framer Motion (layout animations, hero reveals) |
| Scroll animations | GSAP + ScrollTrigger (section reveals, timeline spine draw) |
| Smooth scrolling | Lenis, driven by GSAP's ticker and synced to ScrollTrigger |
| 3D hero | React Three Fiber + drei — lazy-loaded particle storm |

## Local Setup

Requires **Node.js ≥ 18**.

```bash
npm install
npm run dev        # dev server at http://localhost:5173
```

## Build & Preview

```bash
npm run build      # type-checks (tsc -b) then bundles to /dist
npm run preview    # serve the production build locally
```

The three.js/R3F bundle is code-split into its own chunk (`three`) and only
fetched when the hero canvas mounts, behind a `Suspense` loader. Animation
libraries are grouped into a `motion` chunk. Everything else ships in a small
entry bundle for fast first paint.

## Deployment (Vercel)

1. Push this repository to GitHub.
2. In [Vercel](https://vercel.com), click **Add New → Project** and import the repo.
3. Vercel auto-detects Vite. Confirm:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Deploy. Every push to `main` triggers a production deployment; branches get preview URLs.

No environment variables are required.

### Alternative hosts

- **Netlify:** build command `npm run build`, publish directory `dist`.
- **GitHub Pages:** set `base` in `vite.config.ts` to `'/<repo-name>/'`, build, and publish `dist`.

## Project Structure

```
src/
├── components/     # Reusable UI: Cursor, MagneticButton, SectionHeading, Loader, ParticleScene (R3F)
├── sections/       # Page sections: Hero, About, Experience, Publication, Projects, Skills, Contact
├── hooks/          # useLenis (smooth scroll), useMagnetic (hover pull), useSectionReveal (GSAP)
├── data/           # resume.ts — all portfolio content, strictly typed
├── types/          # Shared TypeScript interfaces for all data models
└── styles/         # Tailwind entry + custom component/utility layers
```

## Performance Notes

- R3F canvas is `lazy()`-loaded with a `Suspense` fallback so three.js never blocks first paint.
- Particle count drops from 5,200 → 2,200 on small screens; device pixel ratio capped at 1.75.
- Custom cursor and `cursor: none` apply only on fine-pointer (mouse) devices.
- `prefers-reduced-motion` collapses all animations for accessibility.
