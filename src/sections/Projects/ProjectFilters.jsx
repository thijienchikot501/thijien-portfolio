import { motion } from 'framer-motion';
import { durations, easings } from '@/lib/motion.js';
import { cn } from '@/utils/cn.js';

/**
 * Category filter bar.
 * Active state animates with Framer Motion's `layoutId` for the underline.
 * Filters are derived from project data — a category only appears if it has
 * at least one matching project (see Projects.jsx).
 */
export default function ProjectFilters({ categories, active, onChange, labels }) {
  return (
    <ul
      role="tablist"
      aria-label="Filter projects by category"
      className="flex flex-wrap items-center gap-2"
    >
      {categories.map((cat) => {
        const isActive = active === cat;
        const label = cat === 'all' ? 'All Projects' : labels[cat] ?? cat;
        return (
          <li key={cat} role="presentation">
            <button
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onChange(cat)}
              className={cn(
                'relative rounded-button border px-4 py-2 text-sm font-medium transition-colors duration-200',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-bg-base',
                isActive
                  ? 'border-accent-cyan/60 bg-accent-cyan/10 text-text-primary'
                  : 'border-border-subtle bg-bg-surface/50 text-text-secondary hover:border-accent-cyan/40 hover:text-text-primary'
              )}
            >
              {label}
              {isActive && (
                <motion.span
                  layoutId="project-filter-underline"
                  className="absolute inset-x-3 -bottom-px h-0.5 rounded-full bg-gradient-to-r from-accent-cyan via-accent-blue to-accent-violet"
                  transition={{ duration: durations.fast, ease: easings.easeOut }}
                />
              )}
            </button>
          </li>
        );
      })}
    </ul>
  );
}