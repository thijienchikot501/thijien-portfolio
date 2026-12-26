import { motion } from 'framer-motion';
import {
  Brain,
  Code2,
  Cpu,
  Database,
  GitBranch,
  Globe,
  LineChart,
  Server,
} from 'lucide-react';
import { variants, scrollReveal } from '@/lib/motion.js';
import { cn } from '@/utils/cn.js';

/**
 * Simple technology-interest strip rendered under the hero.
 * Purely presentational — no proficiency claims, no percentages.
 */
const items = [
  { label: 'Python', icon: Code2 },
  { label: 'React', icon: Globe },
  { label: 'JavaScript', icon: Code2 },
  { label: 'PHP', icon: Server },
  { label: 'SQL', icon: Database },
  { label: 'Artificial Intelligence', icon: Brain },
  { label: 'Machine Learning', icon: Cpu },
  { label: 'Data Science', icon: LineChart },
];

export default function TechStrip({ className }) {
  return (
    <motion.section
      variants={variants.fadeIn}
      {...scrollReveal}
      aria-label="Technology interests"
      className={cn('border-y border-border-subtle bg-bg-surface/30', className)}
    >
      <div className="mx-auto max-w-6xl px-5 py-6 sm:px-6 lg:px-8">
        <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
          {items.map(({ label, icon: Icon }) => (
            <li
              key={label}
              className="inline-flex items-center gap-2 text-sm text-text-secondary"
            >
              <Icon size={15} aria-hidden="true" className="text-accent-cyan" />
              <span>{label}</span>
            </li>
          ))}
        </ul>
      </div>
    </motion.section>
  );
}