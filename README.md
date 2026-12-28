# שירלי ימין | Sherly Yamin — MEC

Site for שירלי ימין | Sherly Yamin (קוסמטיקה רפואית, כפר יונה): a Next.js 14 static-export site with a scroll-driven Three.js serum bottle, GSAP ScrollTrigger choreography, and a pinned horizontal treatments gallery.

## Stack

- Next.js 14 (App Router, `output: 'export'`, `trailingSlash: false`)
- React 18 + TypeScript
- Three.js via `@react-three/fiber` and `@react-three/drei`
- GSAP + ScrollTrigger, Lenis smooth scroll
- Tailwind CSS
- Playwright for E2E verification

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
```

## Build & preview

```bash
npm run build      # static export to ./out
node scripts/static-server.js   # serves ./out at http://localhost:3000
```

## Tests

```bash
npx playwright test
```

Runs the Playwright suite on desktop (1440×900) and mobile (390×844) against the static export.

## Routes

`/` · `/treatments` · `/about` · `/pricing` · `/booking` · `/contact` · `/product/[id]`

## Structure

```
src/app/              App Router pages, layout and global styles
src/components/       Sections, gallery, chrome and providers
src/components/three/ Home + subpage 3D scenes, procedural studio lighting
src/components/stage/ Stage helpers
src/data/             Treatments and products data
public/img/           Gallery card artwork (SVG)
scripts/              Static preview server
tests/                Playwright verification specs
```

## Deploy

`netlify.toml` builds with `npm run build` and publishes the `out/` directory.
