/**
 * Centralized motion tokens (Phase 1 §7.3).
 * Pure config — no React — shared by Framer Motion and CSS easing.
 */
export const durations = {
  fast: 0.2,
  base: 0.4,
  slow: 0.8,
  orbital: 30,
};

export const easings = {
  easeOut: [0.22, 1, 0.36, 1],
  easeInOut: [0.65, 0, 0.35, 1],
};

export const transitions = {
  fast: { duration: durations.fast, ease: easings.easeOut },
  base: { duration: durations.base, ease: easings.easeOut },
  slow: { duration: durations.slow, ease: easings.easeInOut },
};

export const variants = {
  fadeUp: {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: transitions.base },
  },
  fadeIn: {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: transitions.base },
  },
  scaleIn: {
    hidden: { opacity: 0, scale: 0.96 },
    visible: { opacity: 1, scale: 1, transition: transitions.base },
  },
  stagger: {
    visible: { transition: { staggerChildren: 0.08 } },
  },
};

export const scrollReveal = {
  initial: 'hidden',
  whileInView: 'visible',
  viewport: { once: true, amount: 0.2 },
};