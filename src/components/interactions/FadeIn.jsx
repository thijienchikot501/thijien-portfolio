import { motion } from 'framer-motion';

/**
 * Scroll-reveal wrapper.
 * Fades and slides in when the element enters the viewport.
 * Uses `motion.create()` so any tag can be rendered: <FadeIn as="h2">.
 *
 * Props:
 *   - as:        HTML tag or component (default 'div')
 *   - delay:     seconds (default 0)
 *   - duration:  seconds (default 0.7)
 *   - x:         initial horizontal offset (default 0)
 *   - y:         initial vertical offset (default 30)
 */
export default function FadeIn({
  children,
  as = 'div',
  delay = 0,
  duration = 0.7,
  x = 0,
  y = 30,
  className,
  ...rest
}) {
  const MotionTag = motion.create(as);

  return (
    <MotionTag
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '50px', amount: 0 }}
      transition={{ delay, duration, ease: [0.25, 0.1, 0.25, 1] }}
      className={className}
      {...rest}
    >
      {children}
    </MotionTag>
  );
}