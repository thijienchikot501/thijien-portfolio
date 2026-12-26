import ScrollBackgrounds from '@/components/background/ScrollBackgrounds.jsx';
import GridBackground from '@/components/background/GridBackground.jsx';
import DotGrid from '@/components/background/DotGrid.jsx';
import GradientOrbs from '@/components/background/GradientOrbs.jsx';
import ParticleField from '@/components/background/ParticleField.jsx';
import SpotlightOverlay from '@/components/background/SpotlightOverlay.jsx';
import { useMediaQuery } from '@/hooks/useMediaQuery.js';
import { useReducedMotion } from '@/hooks/useReducedMotion.js';
import '@/components/effects/effects.css';

/**
 * Global background — layered cinematic experience.
 *
 * Layer order (back → front, all at -z-10 or lower, all pointer-events-none):
 *   1. ScrollBackgrounds   — 3 images crossfade by scroll + dark overlay
 *   2. GridBackground      — faint 56px grid
 *   3. DotGrid             — 24px dot pattern (neutral white)
 *   4. GradientOrbs        — dimmed cyan/blue/violet orbs
 *   5. ParticleField       — cyan/blue/violet particles
 *   6. SpotlightOverlay    — cursor-reactive white spotlight
 *
 * Content sits at z-10 (above the whole background stack).
 */
export default function GlobalBackground() {
  const finePointer = useMediaQuery('(hover: hover) and (pointer: fine)');
  const reducedMotion = useReducedMotion();
  const parallaxEnabled = finePointer && !reducedMotion;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Scroll-driven image layer + readability overlay */}
      <ScrollBackgrounds />

      {/* Decorative layers on top of the images (very subtle) */}
      <GridBackground />
      <DotGrid />
      <GradientOrbs parallaxEnabled={parallaxEnabled} />
      <ParticleField />
      <SpotlightOverlay />
    </div>
  );
}