import type { Transition } from 'framer-motion'

/**
 * Exact animation curves measured from https://apollotemplate.framer.website/
 * - Hero / header appear: opacity .001, perspective(1200px) scale(.9) -> identity
 *   duration ~0.56s, ease cubic-bezier(0.3, 0, 0.2, 1)
 * - Lower-page (Get in touch) appear: opacity .9, scale .98, y 50 -> identity
 *   exponential-like ease-out ~0.6s
 * - Hover transitions (BlurImage, Icon grayscale, GlowBorder, Social Glow):
 *   exponential decay tau ~0.28s -> cubic-bezier(0.15, 0.6, 0.3, 1) over 1.2s
 * - Role carousel: 3000ms interval, 20px step, ~1.0s ease-out
 */

export const APPEAR_EASE = [0.3, 0, 0.2, 1] as const
export const EXPO_EASE = [0.15, 0.6, 0.3, 1] as const

export const heroAppearTransition = (delay = 0): Transition => ({
  duration: 0.56,
  delay,
  ease: APPEAR_EASE,
})

export const contactAppearTransition = (delay = 0): Transition => ({
  duration: 0.65,
  delay,
  ease: EXPO_EASE,
})

export const roleSlideTransition: Transition = {
  duration: 1.05,
  ease: [0.16, 0.84, 0.32, 1],
}

export const buyButtonTransition: Transition = {
  duration: 0.55,
  delay: 1.2,
  ease: APPEAR_EASE,
}

/**
 * Fastfolio-style motion (measured from https://fastfolio.framer.website/)
 * - Letter reveal: opacity .001, blur(10px), y 10 -> identity, staggered
 * - Section body / cards: opacity 0, y 20|50 -> identity
 */
export const LETTER_EASE = [0.22, 1, 0.36, 1] as const

export const letterRevealTransition = (delay = 0): Transition => ({
  duration: 0.55,
  delay,
  ease: LETTER_EASE,
})

export const sectionFadeUpTransition = (delay = 0): Transition => ({
  duration: 0.6,
  delay,
  ease: APPEAR_EASE,
})

export const cardFadeUpTransition = (delay = 0): Transition => ({
  duration: 0.65,
  delay,
  ease: APPEAR_EASE,
})

export const accordionTransition: Transition = {
  duration: 0.45,
  ease: APPEAR_EASE,
}
