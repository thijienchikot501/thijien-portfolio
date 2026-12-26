import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useReducedMotion } from '@/hooks/useReducedMotion.js';

/**
 * Character-by-character scroll-driven opacity reveal.
 * Each character starts at opacity 0.2 and animates to 1 as the user
 * scrolls the paragraph through the viewport.
 *
 * The paragraph is the scroll target. Characters are rendered as
 * absolutely-positioned overlay spans on top of invisible placeholders —
 * this preserves text flow and line wrapping.
 */
export default function AnimatedText({ text, className }) {
  const reduced = useReducedMotion();
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.8', 'end 0.2'],
  });

  // Reduced motion: skip the animation, render plain text
  if (reduced) {
    return <p className={className}>{text}</p>;
  }

  const chars = text.split('');
  const total = chars.length;

  return (
    <p ref={ref} className={`relative ${className ?? ''}`} aria-label={text}>
      {/* Invisible placeholders preserve layout + line breaks */}
      <span aria-hidden="true" className="opacity-0">
        {text}
      </span>

      {/* Absolutely positioned animated layer */}
      <span aria-hidden="true" className="absolute inset-0">
        {chars.map((char, i) => {
          const start = i / total;
          const end = (i + 1) / total;
          // eslint-disable-next-line react-hooks/rules-of-hooks
          return (
            <Char
              key={i}
              char={char}
              progress={scrollYProgress}
              range={[start, end]}
            />
          );
        })}
      </span>
    </p>
  );
}

function Char({ char, progress, range }) {
  const opacity = useTransform(progress, range, [0.2, 1]);
  return (
    <motion.span
      style={{ opacity, display: 'inline' }}
      className="inline"
    >
      {char}
    </motion.span>
  );
}