import { useScroll } from 'framer-motion';
import BackgroundLayer from '@/components/background/BackgroundLayer.jsx';
import BackgroundOverlay from '@/components/background/BackgroundOverlay.jsx';
import { backgroundImages } from '@/data/backgroundImages.js';
import { useScrollBackground } from '@/hooks/useScrollBackground.js';

/**
 * Scroll-driven background stack.
 *
 * Three images crossfade based on scroll progress 0..1:
 *   0 → 0.42   : Background 1 (Hero / top)
 *   0.30 → 0.42: crossfade 1 → 2
 *   0.42 → 0.72: Background 2 (middle)
 *   0.72 → 0.85: crossfade 2 → 3
 *   0.85 → 1.00: Background 3 (bottom)
 *
 * Layer order (back to front):
 *   1. Image 1 (opacity 1 near top)
 *   2. Image 2 (opacity 1 in middle)
 *   3. Image 3 (opacity 1 near bottom)
 *   4. BackgroundOverlay (dark gradient on top of all images)
 *
 * Because the fade windows sum to 1, exactly one image dominates at any
 * scroll position — no gaps, no double-bright moments.
 *
 * `pointer-events: none` — never blocks interaction.
 * Reverses naturally on scroll-up (opacity is derived from scrollYProgress,
 * which reverses when scroll reverses).
 */
export default function ScrollBackgrounds() {
  const opacities = useScrollBackground();
  const { scrollYProgress } = useScroll();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Three image layers — bottom of the stack, at -z-10 */}
      {backgroundImages.map((image, index) => (
        <BackgroundLayer
          key={image.id}
          image={image}
          opacity={opacities[index]}
          scrollYProgress={scrollYProgress}
        />
      ))}

      {/* Dark readability overlay on top of all images */}
      <BackgroundOverlay />
    </div>
  );
}