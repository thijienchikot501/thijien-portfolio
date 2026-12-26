# Animation system

Centralized motion tokens and reusable animation components.

## Files

- `transitions.js` — durations + easing curves
- `variants.js` — shared Framer Motion variants
- `motionConfig.js` — root `MotionConfig` options
- `ScrollReveal.jsx` — wrapper that applies a scroll-reveal variant

## Usage

Import tokens from `@/animations/transitions.js`:

    import { easings, durations, transitions } from '@/animations/transitions.js';

Import variants from `@/animations/variants.js`:

    import { fadeUp, stagger, cardEntrance, scrollReveal } from '@/animations/variants.js';

Wrap one-off scroll reveals:

    import ScrollReveal from '@/animations/ScrollReveal.jsx';
    <ScrollReveal><p>Some content</p></ScrollReveal>

## Backward compatibility

`@/lib/motion.js` re-exports everything from this folder so existing
imports (`import { variants, durations } from '@/lib/motion.js'`)
continue to work unchanged.

## Reduced motion

`MotionConfig reducedMotion="user"` in `App.jsx` collapses transform
and opacity animations when the OS-level reduced-motion preference is
set. CSS-based animations are paused by the `prefers-reduced-motion`
rule in `src/index.css`.