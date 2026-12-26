import { useScroll, useTransform } from 'framer-motion';
import { backgroundImages } from '@/data/backgroundImages.js';

/**
 * Computes three opacity motion values driven by document scroll.
 *
 * Each image's opacity:
 *   in  = clamp((p - fadeIn.start) / (fadeIn.end - fadeIn.start), 0, 1)
 *   out = clamp((fadeOut.end - p) / (fadeOut.end - fadeOut.start), 0, 1)
 *   opacity = in * out
 *
 * The clamp is achieved by choosing input/output ranges that map the
 * linear scroll progress to a value that saturates at 0 and 1.
 * `useTransform` handles this — we pass 4 control points so it can
 * interpolate piecewise:
 *
 *   input :  [0, fadeIn.start, fadeIn.end, fadeOut.start, fadeOut.end, 1]
 *   output : [0, 0,            1,           1,             0,             0]
 *
 * For the last image (fadeOut.start === 1), useTransform clamps naturally
 * because the last control points are [1, 0] and [1, 0].
 */
export function useScrollBackground() {
  const { scrollYProgress } = useScroll();

  const opacities = backgroundImages.map((img) => {
    const { fadeIn, fadeOut } = img;

    // Build piecewise control points — if fadeIn.start === fadeOut.end (never),
    // fall back to constant 1.
    const inputPoints = [
      0,
      fadeIn.start,
      fadeIn.end,
      fadeOut.start,
      fadeOut.end,
      1,
    ];
    const outputPoints = [0, 0, 1, 1, 0, 0];

    // Deduplicate repeated values (Framer Motion requires strictly increasing
    // input range for useTransform). If fadeIn.start === 0, drop the first 0.
    const filtered = [];
    for (let i = 0; i < inputPoints.length; i++) {
      if (i === 0 || inputPoints[i] > inputPoints[i - 1]) {
        filtered.push({ input: inputPoints[i], output: outputPoints[i] });
      }
    }

    // Special case: image that fades in at 0 and fades out at end
    // (like background-one). filter guarantees a valid increasing sequence.
    return useTransform(
      scrollYProgress,
      filtered.map((p) => p.input),
      filtered.map((p) => p.output)
    );
  });

  return opacities;
}