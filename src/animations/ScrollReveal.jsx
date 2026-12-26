import { motion } from 'framer-motion';
import { fadeUp, scrollReveal } from '@/animations/variants.js';

/**
 * Reusable scroll-reveal wrapper.
 *
 * Usage:
 *   <ScrollReveal>
 *     <p>Content</p>
 *   </ScrollReveal>
 *
 * Optional `variant` prop lets callers pick a different entrance
 * (fadeIn, scaleIn, etc.) — defaults to fadeUp.
 */
export default function ScrollReveal({
  children,
  variant = fadeUp,
  delay = 0,
  className,
  as = 'div',
}) {
  const MotionTag = motion[as] ?? motion.div;
  const customVariant =
    delay > 0
      ? {
          hidden: variant.hidden,
          visible: {
            ...variant.visible,
            transition: {
              ...variant.visible.transition,
              delay,
            },
          },
        }
      : variant;

  return (
    <MotionTag variants={customVariant} {...scrollReveal} className={className}>
      {children}
    </MotionTag>
  );
}