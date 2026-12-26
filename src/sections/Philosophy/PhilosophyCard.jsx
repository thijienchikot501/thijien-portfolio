import { motion } from 'framer-motion';
import {
  Brain,
  Code2,
  Layers,
  Rocket,
  Target,
  Wrench,
} from 'lucide-react';
import { cardEntrance } from '@/animations/variants.js';
import { cn } from '@/utils/cn.js';

const iconMap = { Target, Wrench, Brain, Code2, Layers, Rocket };

export default function PhilosophyCard({ principle }) {
  const Icon = iconMap[principle.icon] ?? Target;

  const onPointerMove = (e) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    el.style.setProperty('--spot-x', `${x}%`);
    el.style.setProperty('--spot-y', `${y}%`);
  };

  return (
    <motion.article
      variants={cardEntrance}
      onPointerMove={onPointerMove}
      className={cn(
        'group relative flex h-full flex-col overflow-hidden rounded-card border border-border-subtle bg-bg-surface/60 p-5 backdrop-blur-md',
        'transition-all duration-300 hover:-translate-y-1 hover:border-accent-violet/40',
        'hover:shadow-[0_0_32px_-6px_rgba(139,92,246,0.35)]'
      )}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            'radial-gradient(240px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgba(139,92,246,0.18), transparent 60%)',
        }}
      />

      <div className="relative flex items-start justify-between">
        <span
          aria-hidden="true"
          className="font-mono text-xs tracking-widest text-text-secondary/70"
        >
          {principle.number}
        </span>
        <span
          aria-hidden="true"
          className="inline-flex h-10 w-10 items-center justify-center rounded-button bg-gradient-to-br from-accent-cyan/20 via-accent-blue/15 to-accent-violet/20 text-accent-violet"
        >
          <Icon size={20} aria-hidden="true" />
        </span>
      </div>

      <h4 className="relative mt-4 font-display text-base font-semibold text-text-primary">
        {principle.title}
      </h4>
      <p className="relative mt-2 text-sm leading-relaxed text-text-secondary">
        {principle.description}
      </p>
    </motion.article>
  );
}