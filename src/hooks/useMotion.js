import { useInView } from 'framer-motion'
import { useRef } from 'react'

// Respects prefers-reduced-motion
const reduced = typeof window !== 'undefined'
  ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
  : false

export const fadeUp = {
  hidden: reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
}

export const fadeIn = {
  hidden: reduced ? { opacity: 1 } : { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.5, ease: 'easeOut' } },
}

export const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
}

export const staggerFast = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.05 } },
}

export const slideRight = {
  hidden: reduced ? { opacity: 1, x: 0 } : { opacity: 0, x: -24 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
}

// Hook: returns ref + whether element is in view (fires once)
export function useReveal(threshold = 0.12) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: threshold })
  return { ref, inView }
}
