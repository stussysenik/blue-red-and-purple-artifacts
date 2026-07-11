# showcase-deploy

Build quality and deployment of the concept as a cold-outreach asset.

## ADDED Requirements

### Requirement: Concept labeling is persistent and honest
The deployed page SHALL carry the concept ribbon at the top ("Concept redesign by [studio] · not affiliated with S'MAC · content & photos © S'MAC NYC") and the matching footer credit. The studio name placeholder MUST be replaced with the real studio name before the deploy is shared externally. The label MUST NOT be hidden, collapsed, or removed.

#### Scenario: Visitor understands it is a concept
- **WHEN** anyone opens the deployed URL
- **THEN** the non-affiliation ribbon is visible at the top of the page without scrolling or interaction

### Requirement: Deploy is excluded from search indexing
The page SHALL include `<meta name="robots" content="noindex, nofollow">` and the deployment SHALL live on a neutral Vercel URL (e.g. `smac-concept.vercel.app`) — never on a domain implying S'MAC ownership.

#### Scenario: Crawler exclusion
- **WHEN** the deployed page's HTML head is fetched
- **THEN** the noindex robots meta tag is present

### Requirement: Static production build on Vite + Svelte + UnoCSS
The site SHALL build with Vite to a fully static output (no SSR runtime needed), using Svelte 5 components and UnoCSS with `presetTachyons` (fall back to `presetWind` + equivalent shortcuts only if the tachyons preset is unavailable — record the substitution in design.md). Quality gates: `oxlint` and `svelte-check` pass with zero errors, and `vite build` succeeds.

#### Scenario: Clean build and checks
- **WHEN** `npm run check && npm run build` runs
- **THEN** oxlint, svelte-check and the production build all exit 0

### Requirement: Performance budget
The deployed page SHALL score ≥ 95 on Lighthouse Performance, Accessibility, and Best Practices (mobile emulation), with total transfer ≤ 1.2 MB on first load (images included, thanks to responsive variants and lazy loading) and JS ≤ 90 KB gzipped (Svelte runtime + GSAP).

#### Scenario: Lighthouse verification on the live deploy
- **WHEN** a Lighthouse mobile audit runs against the production Vercel URL
- **THEN** Performance ≥ 95, Accessibility ≥ 95, Best Practices ≥ 95, and CLS < 0.02

### Requirement: Deployed to Vercel production
The site SHALL be deployed to Vercel as a production deployment on a neutral project name, and the final URL verified live (HTTP 200, correct content) before being reported as done.

#### Scenario: Live URL verification
- **WHEN** the production deploy completes
- **THEN** fetching the URL returns 200 with the concept page HTML, and the URL is reported to the user as the outreach asset
