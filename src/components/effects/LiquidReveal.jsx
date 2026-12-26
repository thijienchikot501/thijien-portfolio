import { motion } from 'framer-motion';
import { easings } from '@/lib/motion.js';
import { cn } from '@/utils/cn.js';

/**
 * LiquidReveal — scroll-triggered fade-up with blur-to-sharp.
 *
 * Used for paragraphs and section content wrappers. Unlike the phase 12
 * fadeUp (which only does opacity + y), this adds a subtle blur transition
 * for a "liquid" settling feel.
 *
 * Respects reduced motion (MotionConfig at root collapses transforms).
 */
export default function LiquidReveal({
  children,
  className,
  as = 'div',
  delay = 0,
  y = 20,
  blur = 6,
  duration = 0.7,
  trigger = 'inview',
}) {
  const MotionTag = motion[as] ?? motion.div;

  const variants = {
    hidden: {
      opacity: 0,
      y,
      filter: `blur(${blur}px)`,
    },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: {
        duration,
        delay,
        ease: easings.easeOut,
      },
    },
  };

  const triggerProps =
    trigger === 'inview'
      ? { whileInView: 'visible', viewport: { once: true, amount: 0.3 } }
      : { animate: 'visible' };

  return (
    <MotionTag
      variants={variants}
      initial="hidden"
      {...triggerProps}
      className={cn(className)}
    >
      {children}
    </MotionTag>
  );
}