import { motion, useTransform } from 'framer-motion';
import { useMediaQuery } from '@/hooks/useMediaQuery.js';

/**
 * One background image layer.
 *
 * Renders a fixed, full-viewport layer with:
 *   - background-image (cover)
 *   - opacity driven by the passed motion value
 *   - subtle vertical parallax driven by the same scroll progress
 *   - scale animation (1.05 → 1.0) for cinematic depth
 *
 * `pointer-events: none` — never blocks clicks.
 * `aria-hidden="true"` — decorative.
 *
 * Position is chosen by viewport: objectPosition.desktop / tablet / mobile
 * from the background config.
 */
export default function BackgroundLayer({ image, opacity, scrollYProgress }) {
  const isMobile = useMediaQuery('(max-width: 767px)');
  const isTablet = useMediaQuery('(min-width: 768px) and (max-width: 1023px)');

  // Pick objectPosition per viewport
  const objectPosition = isMobile
    ? image.objectPosition.mobile
    : isTablet
      ? image.objectPosition.tablet
      : image.objectPosition.desktop;

  // Parallax: translateY from image.parallax.from → image.parallax.to
  // as scroll goes 0 → 1. Small range (-40px) — subtle, not aggressive.
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    [image.parallax.from, image.parallax.to]
  );

  // Subtle scale animation — image starts slightly larger, settles as scroll
  const scale = useTransform(
    scrollYProgress,
    [0, 1],
    [image.scale.from, image.scale.to]
  );

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0"
      style={{
        opacity,
        backgroundImage: `url(${image.src})`,
        backgroundSize: 'cover',
        backgroundPosition: objectPosition,
        backgroundRepeat: 'no-repeat',
        y,
        scale,
        willChange: 'opacity, transform',
      }}
    />
  );
}