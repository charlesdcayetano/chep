import anime from 'animejs'

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/**
 * Authored focal entrance for the page using natural exponential deceleration (easeOutExpo)
 */
export function animatePageEntrance(containerSelector = '#main') {
  if (typeof window === 'undefined' || prefersReducedMotion()) return

  anime({
    targets: `${containerSelector} > *`,
    translateY: [10, 0],
    opacity: [0, 1],
    delay: anime.stagger(45, { start: 10 }),
    duration: 420,
    easing: 'easeOutExpo',
  })
}

/**
 * Crisp Anime.js panel transition when switching master-detail project or tab views
 */
export function animatePanelReveal(target: HTMLElement | null) {
  if (!target || prefersReducedMotion()) return
  anime.remove(target)
  anime({
    targets: target,
    opacity: [0.35, 1],
    translateY: [6, 0],
    duration: 240,
    easing: 'easeOutQuint',
  })
}

/**
 * Staggered list/grid reveal for filtered items (Projects, Gear, Resources)
 */
export function animateStaggerList(selectorOrElements: string | HTMLElement | NodeListOf<Element> | null) {
  if (!selectorOrElements || prefersReducedMotion()) return
  anime.remove(selectorOrElements)
  anime({
    targets: selectorOrElements,
    opacity: [0, 1],
    translateY: [8, 0],
    delay: anime.stagger(25, { start: 0 }),
    duration: 280,
    easing: 'easeOutQuart',
  })
}

/**
 * Immediate, disciplined tactile press feedback (no sloppy bounce)
 */
export function animateElasticClick(target: HTMLElement | null) {
  if (!target || prefersReducedMotion()) return
  anime.remove(target)
  anime({
    targets: target,
    scale: [0.97, 1],
    duration: 180,
    easing: 'easeOutQuad',
  })
}

/**
 * Subtle lift for interactive badges
 */
export function animateBadgeHover(target: HTMLElement | null) {
  if (!target || prefersReducedMotion()) return
  anime.remove(target)
  anime({
    targets: target,
    translateY: -1.5,
    duration: 160,
    easing: 'easeOutQuad',
  })
}

export function animateBadgeLeave(target: HTMLElement | null) {
  if (!target || prefersReducedMotion()) return
  anime.remove(target)
  anime({
    targets: target,
    translateY: 0,
    duration: 160,
    easing: 'easeOutQuad',
  })
}
