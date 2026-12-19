import { cn } from '@/utils/cn.js';

/**
 * Semantic <section> wrapper with consistent vertical rhythm.
 * `id` enables anchor navigation (Phase 3).
 */
export default function Section({ id, className, children, ...rest }) {
  return (
    <section id={id} className={cn('py-16 md:py-24', className)} {...rest}>
      {children}
    </section>
  );
}