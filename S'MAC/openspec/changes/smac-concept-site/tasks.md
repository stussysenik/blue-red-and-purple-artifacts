# Tasks: S'MAC Concept Site

Verify each task before checking it off (binary truth: command output or rendered result, not "looks right"). Open `reference/smac-concept.html` in a browser before writing any code.

## 1. Scaffold & gates

- [x] 1.1 Scaffold Vite + Svelte 5 (TS) app at repo root; add UnoCSS with `presetTachyons` (fallback per design.md) and theme tokens for paper/ink/orange/haze. Verify: `npm run dev` serves a blank page with tokens applied.
- [x] 1.2 Wire quality gates: `oxlint` (correctness/suspicious/perf = error), `svelte-check`, scripts `lint` / `check` / `build`. Verify: `npm run check` exits 0 on the scaffold.
- [x] 1.3 Add `noindex, nofollow` robots meta + `<title>` + concept-appropriate meta description to `index.html`. Verify: present in built `dist/index.html`.

## 2. Content & assets

- [x] 2.1 Create `src/content.ts` with the twelve menu items (names, ingredients, prices), mosaic tile definitions, hours/address/phone/subway, and all outbound URLs — copied verbatim from the reference mockup. Verify: diff against mockup content, zero deviations.
- [x] 2.2 Image pipeline: copy `reference/photos/` originals into the build, generate AVIF/WebP + JPEG fallback at 2 widths each; hero eager, rest lazy. Verify: built page makes zero requests to getbento/imgix hosts; largest served image ≤ 200 KB.

## 3. Sections (port the mockup faithfully)

- [x] 3.1 `Ribbon` + `Nav` (sticky, wordmark, single Order CTA) + `Footer` (socials, catering, gift cards, concept credit). Verify: ribbon visible without scroll at 320px and 1440px.
- [x] 3.2 `Hero`: full-bleed photo, scrim, label, uppercase headline, order CTA. Verify: text contrast ≥ 4.5:1 over the scrim; one `h1`.
- [x] 3.3 `Mosaic`: 6 tiles, CSS grid — 2 cols mobile / 4 cols ≥768px with tall+wide spans, caption chips, square corners. Verify: reflow at 320/768/1440px with no horizontal scroll.
- [x] 3.4 `Statement` band (orange, quote) + `Menu` ("The Twelve" bordered grid + footnote). Verify: 12 items match content.ts; hover state works; tabular prices align.
- [x] 3.5 `Visit`: hours/address/phone over dusk photo with scrim + order CTA. Verify: maps/tel/Toast links resolve.

## 4. Motion

- [x] 4.1 `src/motion.ts`: GSAP + ScrollTrigger reveals (hero stagger on load, tiles/menu/statement on enter; ≤0.6s, ≤24px, once) inside `gsap.matchMedia` reduced-motion guard. Verify: reveals fire once while scrolling; with OS reduced-motion on, page is fully static.
- [x] 4.2 Confirm zero motion-induced layout shift. Verify: Lighthouse CLS < 0.02.

## 5. Verify & deploy

- [x] 5.1 Full check: `npm run check && npm run build`, then keyboard-only pass (focus visible on every interactive element) and 320→1920px overflow sweep on the built output. Verify: all exit 0 / pass.
- [ ] 5.2 Replace `[Your Studio]` placeholder with the real studio name (ask the user if still unset — do not deploy the placeholder).
- [ ] 5.3 Deploy `dist/` to Vercel production as project `smac-concept`. Verify: URL returns 200 with the concept page.
- [ ] 5.4 Lighthouse mobile audit against the live URL. Verify: Performance/Accessibility/Best Practices ≥ 95; report scores + final URL to the user.
