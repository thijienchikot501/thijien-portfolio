/**
 * Centralized transition tokens for the whole portfolio.
 *
 * Two easing curves:
 *   - `easeOut` (cinematic): [0.16, 1, 0.3, 1] — for major entrances
 *   - `easeOutSoft` (micro): [0.22, 1, 0.36, 1] — for hovers, taps, small reveals
 *
 * Match the CSS easing tokens in index.css where the same curve is needed
 * in plain CSS (`--ease-out-quint` = cinematic easing).
 */

export const easings = {
  // Cinematic — for hero, section entrances, modals
  easeOut: [0.16, 1, 0.3, 1],
  // Soft — for hover, tap, small UI responses
  easeOutSoft: [0.22, 1, 0.36, 1],
  // Symmetric — for looping / in-out animations
  easeInOut: [0.65, 0, 0.35, 1],
};

export const durations = {
  fast: 0.2,
  base: 0.4,
  slow: 0.8,
  cinematic: 1.0,
  orbital: 30,
};

export const transitions = {
  fast: { duration: durations.fast, ease: easings.easeOutSoft },
  base: { duration: durations.base, ease: easings.easeOut },
  slow: { duration: durations.slow, ease: easings.easeOut },
  cinematic: { duration: durations.cinematic, ease: easings.easeOut },
};