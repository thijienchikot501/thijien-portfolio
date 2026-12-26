import { motion, useScroll, useSpring } from 'framer-motion';

/**
 * Thin gradient progress bar fixed at the very top of the viewport.
 * Uses Framer Motion's native scroll listener (rAF-throttled).
 * Decorative — aria-hidden.
 */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 26, restDelta: 0.001 });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: '0% 50%' }}
      className="fixed inset-x-0 top-0 z-[100] h-[2px] bg-gradient-to-r from-white via-zinc-300 to-white"
    />
  );
}