import { cn } from '@/utils/cn.js';

/**
 * Semantic <section> wrapper with consistent vertical rhythm.
 * `id` enables anchor navigation (Phase 3).
 */
export default function Section({ id, className, children, ...rest }) {
  return (
   <section id={id} className={cn('pb-16 pt-28 md:pb-24 md:pt-32', className)} {...rest}>
      {children}
    </section>
  );
}