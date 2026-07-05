import { type Transition, type Variants } from 'framer-motion'

export const calmEase = [0.25, 0.1, 0.25, 1] as const

export function getMessageTransition(reducedMotion: boolean | null): Transition {
  if (reducedMotion) {
    return { duration: 0 }
  }

  return {
    duration: 0.36,
    ease: calmEase,
  }
}

export function getMessageVariants(reducedMotion: boolean | null): Variants {
  return {
    initial: {
      opacity: 0,
      y: reducedMotion ? 0 : 10,
    },
    animate: {
      opacity: 1,
      y: 0,
    },
  }
}

export function getStaggerDelay(index: number, reducedMotion: boolean | null): number {
  if (reducedMotion) {
    return 0
  }

  return 0.04 + index * 0.04
}

export const GUIDE_PAUSE_MS = 550

export const AFTER_ANSWER_PAUSE_MS = 400

export const BETWEEN_GUIDE_LINES_MS = 450

export const INSIGHT_PAUSE_MS = 500
