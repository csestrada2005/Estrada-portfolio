# Samuel Estrada — Portfolio

Next.js 15 + TypeScript + Tailwind CSS portfolio. Deploy-ready for Vercel.

## Setup

```bash
npm install
npm run dev
```

## Screenshot Setup (Required)

Place the project screenshots in `/public/projects/` with these exact filenames:

| File | Source |
|------|--------|
| `rawpaw.png` | Screenshot of rawpaw.store |
| `centenario.png` | Screenshot of grupo-centenario.mx |
| `agastache.png` | Screenshot of estudioagastache.com |
| `papachoa.png` | Screenshot of papachoa.mx |
| `nebustudio.png` | Screenshot of nebustudio.com |
| `asktetr.png` | Screenshot of asktetr.com |

Recommended screenshot dimensions: **1280×800px** (16:10 or 16:9), captured at the top of each page.
The images you already have in the chat are perfect — just rename and drop them in `/public/projects/`.

## File Map

```
app/
  layout.tsx       # Fonts (Space Mono + DM Sans), metadata
  page.tsx         # Root page — assembles all sections
  globals.css      # CSS variables, keyframes, noise/grid utilities

components/
  Hero.tsx         # Name, title, statement, CTA, ticker
  Metrics.tsx      # Animated counters (revenue, sites, users, messages)
  Projects.tsx     # Grid of ProjectCards with project data
  ProjectCard.tsx  # Browser-chrome mockup + hover overlay + tags
  Footer.tsx       # Contact CTA + links

tailwind.config.ts  # Font vars, color tokens, animation extensions
next.config.ts      # Next.js config
```

## Deploy to Vercel

```bash
vercel --prod
```

No environment variables required.

## Design Notes

- **Aesthetic**: Terminal/studio dark — Space Mono for headings/labels, DM Sans for body
- **Accent**: `#E8FF47` (electric yellow-green) — used for primary CTAs, active states, metrics
- **Layout**: Full-bleed sections with `border-[#1E1E1E]` grid separators
- **ProjectCard**: CSS-only browser chrome (no iframes), hover overlay with translate animation
- **Metrics**: IntersectionObserver triggers count-up animation on scroll-into-view
- **Ticker**: CSS `marquee` animation on a duplicated array (seamless loop)

## Customization

Update the `PROJECTS` array in `components/Projects.tsx` to add/edit entries.
Update metrics in `components/Metrics.tsx` (`value` props on `AnimatedStat`).
