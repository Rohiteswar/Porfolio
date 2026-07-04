# Rohiteswar Velagapudi — Portfolio

A single-page portfolio whose spine is a **scroll-driven 3D life story**: seven chapters flown through as a continuous camera path in an abstract, procedural memory-scape (robotics → code → blockchain/AI). Desktop gets the full cinematic fly-through; mobile and `prefers-reduced-motion` get the same story as an elegant typographic timeline. All story text is server-rendered for SEO — the WebGL canvas is lazy-loaded and never in the critical path.

**Stack:** Next.js 14 (App Router) · TypeScript · Tailwind CSS · React Three Fiber + drei · Framer Motion

## Quick start

```bash
npm install     # install dependencies
npm run dev     # http://localhost:3000
npm run build   # production build
npm start       # serve the production build
```

## Deploy to Vercel (zero config)

1. Push this folder to a GitHub/GitLab/Bitbucket repo.
2. Go to [vercel.com/new](https://vercel.com/new), import the repo, click **Deploy**. No environment variables needed.
3. After connecting a custom domain, update `url` in `src/content/site.ts` so canonical URLs, sitemap, and Open Graph point at it.

Or one-click from the CLI:

```bash
npx vercel
```

## Editing content

**Every word on the site lives in one file: [`src/content/site.ts`](src/content/site.ts).**
Name, tagline, the seven journey chapters, skills, projects, the research paper, contact links, and the résumé URL (`resumeUrl`) are all there — edit copy without touching a single component.

## Architecture notes

```
src/
├── content/site.ts              ← ALL editable copy + résumé URL + site URL
├── app/
│   ├── layout.tsx               ← fonts (Fraunces + Inter), Metadata API
│   ├── page.tsx                 ← section composition + JSON-LD Person
│   ├── opengraph-image.tsx      ← dynamic OG card via next/og
│   ├── sitemap.ts / robots.ts   ← generated SEO routes
│   └── globals.css              ← design tokens, grain, focus states
└── components/
    ├── journey/
    │   ├── Journey.tsx          ← picks static vs cinematic rendition
    │   ├── StaticJourney.tsx    ← SSR default: typographic timeline (SEO)
    │   ├── CinematicJourney.tsx ← scroll track, captions, progress rail
    │   ├── JourneyCanvas.tsx    ← <Canvas>, dynamically imported, ssr:false
    │   ├── Scene.tsx            ← the seven procedural 3D scenes + camera rig
    │   └── useJourneyMode.ts    ← viewport / reduced-motion / WebGL detection
    └── …                        ← Hero, Skills, Work, Research, Contact, etc.
```

Performance decisions: LCP is the server-rendered hero text; the canvas mounts only when the journey nears the viewport (IntersectionObserver, 700 px margin) and its frameloop stops entirely when scrolled past; DPR is capped at 1.75; all geometry is procedural (zero asset downloads); phones never receive the 3D bundle.
