import { cn } from '@/utils/cn.js';

/**
 * Reusable per-section ambient glow — monochrome white/silver.
 * Replaces the previous cyan/blue/violet per-section glows.
 */
const VARIANTS = {
  duel: (
    <>
      <div className="absolute left-1/2 top-0 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-white/[0.03] blur-[120px]" />
      <div className="absolute bottom-0 right-0 h-[360px] w-[360px] rounded-full bg-white/[0.025] blur-[120px]" />
    </>
  ),
  corners: (
    <>
      <div className="absolute -left-32 top-20 h-[420px] w-[420px] rounded-full bg-white/[0.03] blur-[120px]" />
      <div className="absolute -right-32 bottom-20 h-[420px] w-[420px] rounded-full bg-white/[0.03] blur-[120px]" />
    </>
  ),
  twin: (
    <>
      <div className="absolute -left-40 top-32 h-[420px] w-[420px] rounded-full bg-white/[0.03] blur-[120px]" />
      <div className="absolute -right-40 bottom-32 h-[420px] w-[420px] rounded-full bg-white/[0.03] blur-[120px]" />
    </>
  ),
};

export default function SectionGlow({ variant = 'corners', className }) {
  return (
    <div
      aria-hidden="true"
      className={cn('pointer-events-none absolute inset-0 -z-10', className)}
    >
      {VARIANTS[variant] ?? VARIANTS.corners}
    </div>
  );
}