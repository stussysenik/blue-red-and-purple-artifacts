# motion-system

GSAP scroll choreography for the concept page. Motion is a garnish on the layout, not the show — fast, purposeful, never blocking reading.

## ADDED Requirements

### Requirement: Scroll-triggered reveals via GSAP
The page SHALL use GSAP with ScrollTrigger for entrance motion only: hero label/headline/CTA staggered on load (≤ 0.6s total, ease-out); mosaic tiles fading up with a small stagger as they enter the viewport; statement band text and menu items reveal once per element. Durations SHALL stay ≤ 0.6s per element, translate distances ≤ 24px, and each animation runs once (no scrub-jacking, no pinning, no parallax).

#### Scenario: Reveals fire once and fast
- **WHEN** the user scrolls the full page at normal speed
- **THEN** each section reveals as it enters, no element animates twice, and no animation delays content readability by more than 0.6s

### Requirement: Reduced motion disables all animation
When `prefers-reduced-motion: reduce` is set, the page SHALL render fully static: all GSAP tweens and ScrollTriggers disabled (via `gsap.matchMedia()` or equivalent), all content at final opacity/position, and the tile hover zoom disabled.

#### Scenario: Reduced-motion user gets static page
- **WHEN** the OS reduced-motion preference is on and the page loads
- **THEN** all content is immediately visible with no transforms, transitions, or tweens running

### Requirement: Motion does not degrade performance
GSAP SHALL be the only animation dependency, imported as ES modules so the bundle stays tree-shaken. Animations SHALL only use compositor-friendly properties (`transform`, `opacity`) and MUST NOT cause layout shift — animated elements reserve their final space (CLS contribution from motion = 0).

#### Scenario: No animation-induced layout shift
- **WHEN** a Lighthouse run measures the page
- **THEN** CLS is < 0.02 and no long tasks are attributable to scroll handlers
