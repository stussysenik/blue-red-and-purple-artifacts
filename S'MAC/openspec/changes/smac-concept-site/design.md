# Design: S'MAC Concept Site

## Context

Greenfield. The visual design is already decided and approved as a self-contained mockup at `reference/smac-concept.html` (open in a browser — it contains the full layout, palette, type treatment and all content with photos embedded as data URIs). This change is a faithful port of that mockup to a production stack, plus GSAP motion and a Vercel deploy. The implementer's job is translation and hardening, **not** redesign.

Approved direction, for orientation: early-CSS-grid one-pager idiom (2016–17 restaurant one-pagers), picture-first, square corners, S'MAC's own content verbatim, orange `#F05A19` as the only loud color.

## Goals / Non-Goals

**Goals:**
- Pixel-faithful production port of the mockup on Vite + Svelte 5 + UnoCSS.
- Add the GSAP reveal choreography the mockup omits (mockup's IntersectionObserver reveals were a stand-in).
- Ship live on Vercel as the cold-outreach asset, honestly labeled, unindexed.

**Non-Goals:**
- No additional pages, sections, CMS, forms, or ordering integration (all CTAs link out to S'MAC's existing Toast/social URLs).
- No copy rewriting or brand invention — every word is already in the mockup.
- No SSR/SvelteKit; plain Vite static build is enough for one page.

## Decisions

- **Project layout**: single Vite app at repo root. `src/App.svelte` composes eight section components (`Ribbon`, `Nav`, `Hero`, `Mosaic`, `Statement`, `Menu`, `Visit`, `Footer`). Menu items and mosaic tiles are plain data arrays in `src/content.ts` — data-oriented, one place to edit content.
- **Styling**: UnoCSS for spacing/typography utilities; the handful of bespoke rules the mockup needs (mosaic grid template, overlay scrims, marquee-free hero, focus outlines) live in a single global CSS file. Match the mockup's custom properties (`--paper #FFFDF9`, `--ink #211A14`, `--orange #F05A19`, `--haze #7A6E62`) as UnoCSS theme tokens.
  - **SUBSTITUTION (recorded per spec):** `presetTachyons` is unavailable in the current UnoCSS major (v66 — the preset was dropped and no `@unocss/preset-tachyons` package is published). Per the design's own escape hatch, we fall back to **`presetWind4`** (UnoCSS 66's modern default preset) plus the mockup's semantic CSS ported verbatim into `src/styles/global.css`. The mockup is hand-authored semantic CSS, not atomic utilities, so a faithful port keeps that CSS and uses UnoCSS only for theme tokens/reset — no visual reinterpretation, which is the goal the tachyons requirement was serving.
- **Photos**: source files in `reference/photos/` → copied to `src/assets/`, converted at build time (`sharp` script or `vite-imagetools`) to AVIF/WebP + JPEG fallback, two widths each (~640w / ~1280w). Hero eagerly loaded; everything else `loading="lazy"`.
- **GSAP**: `gsap` + `ScrollTrigger` registered once in `App.svelte` `onMount`, wrapped in `gsap.matchMedia({ '(prefers-reduced-motion: no-preference)': ... })` so reduced-motion tears everything down. Svelte `$effect`/`onMount` per section is overkill — one module (`src/motion.ts`) that queries `data-reveal` attributes keeps the choreography in one file.
- **Quality gates**: `oxlint` (correctness/suspicious/perf = error) + `svelte-check` + `vite build` wired as `npm run check`. No ESLint.
- **Deploy**: `vercel` CLI, project name `smac-concept`, production deploy of the static `dist/`. `noindex` meta baked into `index.html`.

## Risks / Trade-offs

- **presetTachyons availability**: it's a community preset; if it fights UnoCSS's current major version, the fallback (presetWind + shortcuts named in tachyons style) preserves the stack's spirit. Don't burn time forcing it.
- **Data-URI mockup vs. real assets**: the mockup embeds compressed photos; production must re-derive from `reference/photos/` originals, not extract the base64 (quality loss).
- **Spec-work optics**: mitigated by the labeling + noindex requirements in `showcase-deploy` — these are non-negotiable, implement them first, not last.
- **Lighthouse ≥ 95 on mobile with 8 photos**: achievable only if the responsive-variant pipeline actually runs; treat image tooling as core scope, not polish.
