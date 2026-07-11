# concept-page

The one-page S'MAC concept site. Visual source of truth: `../reference/smac-concept.html` (approved mockup — open it in a browser; match it, don't reinterpret it). Photos: `../reference/photos/`.

## ADDED Requirements

### Requirement: Section structure matches the approved mockup
The page SHALL render exactly these sections in order, with no additional sections or copy: (1) concept ribbon, (2) sticky nav with wordmark + single "Order Pickup & Delivery" CTA, (3) full-bleed photo hero with est./location label, headline "Macaroni & cheese, elevated to a meal", and order CTA, (4) six-tile photo mosaic, (5) orange statement band with the quote "Nothing is processed and nothing is pre-cooked.", (6) "The Twelve" menu grid, (7) hours/location band over the dusk storefront photo, (8) footer with social/catering/gift-card links and concept credit.

#### Scenario: Page renders complete
- **WHEN** the deployed page loads
- **THEN** all eight sections are present in the stated order and no lorem, invented copy, or agency-marketing text appears anywhere

### Requirement: All content is S'MAC's own, verbatim
The page SHALL use only content from eatsmac.com: the twelve signature macs with names, ingredient lines and Nosh prices exactly as in the mockup (All-American $7.45 … Parisienne $11.20), hours "Open daily 11am–11pm", address "197 1st Avenue, New York, NY 10003", phone 212-358-7912, subway line note, and outbound links to Toast ordering (`toasttab.com/s-mac-east-village`), Google Maps, `tel:`, Instagram, Facebook, catering and gift-card pages.

#### Scenario: Menu content fidelity
- **WHEN** the menu grid is compared against the reference mockup
- **THEN** all 12 items match name-for-name and price-for-price, including the `*` no-animal-rennet footnote and the gluten-free/vegan note

#### Scenario: Every CTA resolves to a real S'MAC destination
- **WHEN** any link or button on the page is activated
- **THEN** it navigates to a live S'MAC-owned URL (Toast, Maps, tel:, social) — never to a dead anchor or placeholder

### Requirement: Mobile-first responsive CSS grid
Layout SHALL be built mobile-first with CSS grid. The mosaic renders 2 columns on mobile and 4 columns from 768px, with designated tall tiles (`span 2` rows) and wide tiles (`span 2` columns) as in the mockup. The page MUST NOT scroll horizontally at any viewport from 320px to 1920px, and body text MUST NOT require zooming on mobile.

#### Scenario: Mosaic reflows across breakpoints
- **WHEN** the viewport is resized from 320px to 768px to 1440px
- **THEN** the mosaic shows 2 columns below 768px and 4 columns above, tall/wide spans apply only at the 4-column layout, and no horizontal overflow occurs

### Requirement: Square-cornered visual system
The design system SHALL use: warm paper `#FFFDF9`, ink `#211A14`, S'MAC orange `#F05A19`, haze `#7A6E62`; system sans (`-apple-system` … Helvetica stack) with heavy uppercase display type; monospace stack for labels/prices with tabular numerals; `border-radius: 0` on every element (square corners are a deliberate direction).

#### Scenario: No rounded corners
- **WHEN** computed styles are inspected on buttons, tiles, images and cards
- **THEN** every border-radius is 0

### Requirement: Accessibility baseline
The page SHALL have exactly one `h1`, meaningful `alt` text on every photo, visible keyboard focus states (2px orange outline), text contrast ≥ 4.5:1 for body text on its actual background (overlay scrims on photo-backed text count), and touch targets ≥ 44px for the nav and hero CTAs.

#### Scenario: Keyboard-only pass
- **WHEN** the page is traversed by Tab key alone
- **THEN** every interactive element is reachable in visual order and shows a visible focus indicator

### Requirement: Photos are self-hosted and optimized
The eight photos in `reference/photos/` SHALL be served from the site's own build (not hotlinked from BentoBox), converted to responsive modern formats (WebP or AVIF with JPEG fallback via `srcset` or `<picture>`), lazy-loaded below the fold, and sized so no image file exceeds 200 KB at its largest served variant.

#### Scenario: No third-party image requests
- **WHEN** the network panel is inspected on page load
- **THEN** zero requests go to getbento.com/imgix hosts and below-fold images load lazily
