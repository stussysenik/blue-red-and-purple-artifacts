# Proposal: S'MAC Concept Site

## Why

We are pitching S'MAC (eatsmac.com, East Village mac & cheese restaurant, est. 2006) as a design agency's first cold-outreach client. Their current site is a generic BentoBox template. A deployed one-page structural redesign — same content, modern picture-first editorial craft — is the outreach asset that opens the conversation. The approved visual direction exists as a mockup; this change turns it into a production static site.

## What Changes

- New greenfield static site: **Vite + Svelte 5 + UnoCSS (tachyons preset)** — the lightest capable stack.
- One-page, mobile-first, picture-first layout per the approved mockup (early-CSS-grid one-pager idiom: full-bleed photo hero, mosaic tile grid, statement band, compact menu grid, hours-over-photo band, minimal footer).
- **GSAP + ScrollTrigger** motion: fast, purposeful reveals; fully disabled under `prefers-reduced-motion`.
- All content and photography is S'MAC's own — verbatim, no invented copy. Persistent concept labeling (ribbon + footer credit) and `noindex` so the deploy is unmistakably a concept, never an impersonation.
- Production deploy to Vercel on a neutral `*.vercel.app` URL.

## Capabilities

### New Capabilities
- `concept-page`: The one-page site itself — section structure, content fidelity to S'MAC's real menu/hours/copy, mobile-first responsive CSS grid, square-cornered visual system, accessibility baseline.
- `motion-system`: GSAP scroll choreography — what animates, how fast, and the reduced-motion contract.
- `showcase-deploy`: Build, performance budget, concept labeling, noindex, and Vercel deployment of the outreach asset.

### Modified Capabilities
(none — greenfield project)

## Impact

- New repo contents under this directory (currently empty apart from `openspec/` and `.claude/`).
- Dependencies: `svelte`, `vite`, `unocss` (+ tachyons preset), `gsap`, `oxlint` + `svelte-check` as quality gates.
- External: Vercel deployment (neutral project name, e.g. `smac-concept`); links out to S'MAC's real Toast ordering, Google Maps, tel:, and social URLs.
- Reference asset: approved mockup at `openspec/changes/smac-concept-site/reference/smac-concept.html` (self-contained HTML with embedded photos) — the visual source of truth.
