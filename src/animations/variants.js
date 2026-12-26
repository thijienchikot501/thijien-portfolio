import { transitions } from '@/animations/transitions.js';

/**
 * Shared Framer Motion variants.
 * All sections reference these — no inline variant objects in components.
 */

export const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: transitions.base },
};

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: transitions.base },
};

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: { opacity: 1, scale: 1, transition: transitions.base },
};

// Parent container for staggered children
export const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

// Hero headline word stagger
export const letterStagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.05, delayChildren: 0.1 } },
};

export const letterItem = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: transitions.base },
};

// Card entrance variant (used inside staggered grids)
export const cardEntrance = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: transitions.base },
};

// Modal panel entrance
export const modalPanel = {
  hidden: { opacity: 0, y: 24, scale: 0.96 },
  visible: { opacity: 1, y: 0, scale: 1, transition: transitions.base },
  exit: { opacity: 0, y: 16, scale: 0.98, transition: transitions.fast },
};

// Modal backdrop
export const modalBackdrop = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: transitions.fast },
  exit: { opacity: 0, transition: transitions.fast },
};

// Default scroll reveal props — spread onto motion elements
export const scrollReveal = {
  initial: 'hidden',
  whileInView: 'visible',
  viewport: { once: true, amount: 0.15 },
};