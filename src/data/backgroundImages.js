/**
 * Three cinematic background images — scroll-driven crossfade system.
 *
 * Each image has a "fully visible" range and a crossfade transition
 * range into the next image. The scroll bar is normalized to 0..1.
 *
 * Fade formula (implemented in useScrollBackground):
 *   opacity_i(p) = clamp( (p - fadeIn.start) / (fadeIn.end - fadeIn.start), 0, 1 )
 *                × clamp( (fadeOut.end - p) / (fadeOut.end - fadeOut.start), 0, 1 )
 *
 * So each image is 1 during its "full" range, 0 outside its fade edges,
 * and linearly interpolates during fades. Overlapping fade edges sum to 1
 * because the fade windows are complementary.
 *
 * Adjust `fadeIn`/`fadeOut` values if your page lengths differ significantly
 * from the defaults (see notes in the report).
 */
export const backgroundImages = [
  {
    id: 'background-one',
    src: '/images/background1.png',
    alt: '', // decorative — aria-hidden in the DOM
    // Fade IN: from scroll 0 (visible immediately) → 1.0
    fadeIn: { start: 0, end: 0.04 },
    // Fade OUT: 0.30 → 0.42 (hands off to background-two)
    fadeOut: { start: 0.30, end: 0.42 },
    // Parallax: subtle vertical drift
    parallax: { from: 0, to: -40 }, // px at scroll 1.0
    scale: { from: 1.06, to: 1.0 },
    objectPosition: {
      desktop: 'center 30%',
      tablet: 'center 35%',
      mobile: 'center 40%',
    },
  },
  {
    id: 'background-two',
    src: '/images/background2.png',
    alt: '',
    // Fade IN: 0.30 → 0.42 (matches background-one's fadeOut)
    fadeIn: { start: 0.30, end: 0.42 },
    // Fade OUT: 0.72 → 0.85 (hands off to background-three)
    fadeOut: { start: 0.72, end: 0.85 },
    parallax: { from: 0, to: -30 },
    scale: { from: 1.08, to: 1.02 },
    objectPosition: {
      desktop: 'center 45%',
      tablet: 'center 50%',
      mobile: 'center 55%',
    },
  },
  {
    id: 'background-three',
    src: '/images/background3.png',
    alt: '',
    // Fade IN: 0.72 → 0.85 (matches background-two's fadeOut)
    fadeIn: { start: 0.72, end: 0.85 },
    // Fade OUT: never (stays dominant to the end)
    fadeOut: { start: 1, end: 1 },
    parallax: { from: 0, to: -20 },
    scale: { from: 1.06, to: 1.0 },
    objectPosition: {
      desktop: 'center 50%',
      tablet: 'center 50%',
      mobile: 'center 55%',
    },
  },
];

/**
 * Which image to preload immediately — the one shown at scroll 0.
 * `background-two` and `background-three` are loaded via `<link rel="preload">`
 * (they'll be ready before their fade windows open, no flash).
 */
export const initialImageId = 'background-one';