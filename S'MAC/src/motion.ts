// GSAP scroll choreography. Entrance motion only — transform/opacity, ≤0.6s,
// ≤24px, each runs once. Everything lives inside gsap.matchMedia() so a
// reduced-motion preference tears every tween and ScrollTrigger down and the
// page renders fully static (see motion-system spec + global.css guard).
//
// fromTo (not from): global.css pre-sets [data-reveal] to opacity:0 to prevent
// FOUC before this runs, so the reveal MUST declare an explicit opacity:1 end
// state — gsap.from() would read the current (hidden) value as its target and
// animate 0 → 0.
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const HIDDEN = { opacity: 0, y: 24 }
const HIDDEN_SM = { opacity: 0, y: 20 }
const shown = (extra: gsap.TweenVars): gsap.TweenVars => ({
  opacity: 1,
  y: 0,
  ease: 'power2.out',
  ...extra,
})

export function initMotion(): () => void {
  const mm = gsap.matchMedia()

  mm.add('(prefers-reduced-motion: no-preference)', () => {
    // Hero: stagger in on load — 0.6s total across the three elements.
    gsap.fromTo('.hero [data-reveal]', HIDDEN, shown({ duration: 0.4, stagger: 0.1 }))

    // Mosaic tiles: fade up with a small stagger as the grid enters.
    gsap.fromTo(
      '.tile[data-reveal]',
      HIDDEN,
      shown({
        duration: 0.5,
        stagger: 0.08,
        scrollTrigger: { trigger: '.mosaic', start: 'top 80%', once: true },
      }),
    )

    // Statement band text.
    gsap.fromTo(
      '.statement [data-reveal]',
      HIDDEN_SM,
      shown({
        duration: 0.5,
        stagger: 0.1,
        scrollTrigger: { trigger: '.statement', start: 'top 80%', once: true },
      }),
    )

    // Menu items.
    gsap.fromTo(
      '.menu-item[data-reveal]',
      HIDDEN_SM,
      shown({
        duration: 0.45,
        stagger: 0.05,
        scrollTrigger: { trigger: '.menu-grid', start: 'top 85%', once: true },
      }),
    )

    // Visit card.
    gsap.fromTo(
      '.visit [data-reveal]',
      HIDDEN_SM,
      shown({
        duration: 0.5,
        stagger: 0.1,
        scrollTrigger: { trigger: '.visit', start: 'top 75%', once: true },
      }),
    )
  })

  return () => mm.revert()
}
