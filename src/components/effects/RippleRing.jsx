import { motion } from 'framer-motion';
import { cn } from '@/utils/cn.js';

/**
 * RippleRing — expanding ripple circle.
 *
 * Used below the hero heading to finish the droplet animation sequence.
 * Subtle: opacity 0 → 0.4 → 0, scale 0.5 → 2.2.
 *
 * Position it manually with the `className` prop (e.g. `absolute left-1/2 top-full`).
 */
export default function RippleRing({
  className,
  delay = 0,
  size = 'md',
  color = 'rgba(255,255,255,0.15)',
}) {
  const sizes = {
    sm: 'w-20 h-20',
    md: 'w-32 h-32',
    lg: 'w-48 h-48',
  };

  return (
    <motion.span
      aria-hidden="true"
      className={cn(
        'pointer-events-none inline-block rounded-full border',
        sizes[size] ?? sizes.md,
        className
      )}
      style={{ borderColor: color }}
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{
        opacity: [0, 0.5, 0],
        scale: [0.5, 1.5, 2.2],
      }}
      transition={{
        duration: 1.6,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    />
  );
}