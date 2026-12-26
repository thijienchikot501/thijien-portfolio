/**
 * Backwards-compatible re-export shim.
 *
 * All motion tokens now live in `src/animations/`. This file keeps the
 * original import path working for any component that still uses
 * `@/lib/motion.js`.
 *
 * New code should import from `@/animations/transitions.js` or
 * `@/animations/variants.js` directly.
 */
export { easings, durations, transitions } from '@/animations/transitions.js';
export {
  fadeUp,
  fadeIn,
  scaleIn,
  stagger,
  letterStagger,
  letterItem,
  cardEntrance,
  modalPanel,
  modalBackdrop,
  scrollReveal,
} from '@/animations/variants.js';

// Backwards-compatible `variants` object shape (used by Phase 5/6/7 components)
import {
  fadeUp,
  fadeIn,
  scaleIn,
  stagger,
  letterStagger,
  letterItem,
} from '@/animations/variants.js';

export const variants = {
  fadeUp,
  fadeIn,
  scaleIn,
  stagger,
  letterStagger,
  letterItem,
};