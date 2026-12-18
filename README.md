# Research by Julia — Portfolio Site

Static editorial UX research portfolio built with **Astro 5 + MDX** and deployed on **Cloudflare Workers Static Assets** (`$0/yr` hosting).

## Local Development

```bash
npm install
npm run dev        # Live dev server at http://localhost:4321
npm run build      # Build static site to ./dist
npm run preview    # Preview built ./dist locally
npm run check      # Astro + TypeScript check
```

## Editing & Adding Content
- **Case Studies:** Add or edit `.mdx` files in `src/content/case-studies/`. Available reusable research components in `src/components/research/`:
  - `<PhaseStack />` — numbered mixed-methods phase cards
  - `<StatCalloutGrid />` — highlighted metric callouts (with automatic first-view count-up)
  - `<PullQuote />` — light or dark editorial/stakeholder quotes
  - `<InsightTable />` — responsive data tables
  - `<ArtifactFigure />` — captioned image with click-to-zoom lightbox
- **Articles:** Add or edit `.md` files in `src/content/articles/`.
- **Resume PDF:** Replace `public/s/Julia-Stroud-Resume-2026.pdf` (keep the path or update header/hero links).
- **AI Widgets:** `src/components/PortfolioAssistant.astro` and `src/components/OssSurveyArtifact.astro` call the existing Cloudflare Worker (`twilight-lake-14f8.juliastroud15.workers.dev`).

## Contact Form (`/about`)
Set the environment variable `PUBLIC_WEB3FORMS_KEY` (free key at [web3forms.com](https://web3forms.com/)) in Cloudflare Workers Builds → **Settings → Build → Variables and Secrets** so messages email directly to `juliastroud.ux@gmail.com`. Without a key, the form falls back cleanly to a pre-filled `mailto:` draft.

## Cloudflare Workers Builds Settings (GitHub Auto-Deploy)
- **Build command:** `npm run build`
- **Deploy command:** `npx wrangler deploy`
- **Node version:** 20+ (default in Cloudflare Workers Builds)
- **Config file:** `wrangler.jsonc` (serves `./dist` via Workers Static Assets)
