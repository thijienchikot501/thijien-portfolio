import { motion } from 'framer-motion';
import {
  BookOpen,
  Brain,
  Code2,
  LineChart,
} from 'lucide-react';
import { profileHighlights } from '@/data/profile.js';
import { durations, easings } from '@/lib/motion.js';
import { cn } from '@/utils/cn.js';

const iconMap = { Brain, LineChart, Code2, BookOpen };

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const card = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: durations.base, ease: easings.easeOut },
  },
};

export default function ProfileHighlights() {
  return (
    <motion.div
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      className="mt-16"
    >
      <h3 className="font-display text-xl font-semibold tracking-tight sm:text-2xl">
        Professional Profile Highlights
      </h3>
      <p className="mt-2 max-w-2xl text-sm text-text-secondary">
        Areas where I am focusing my professional development.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {profileHighlights.map((item) => {
          const Icon = iconMap[item.icon] ?? Brain;
          return (
            <motion.article
              key={item.id}
              variants={card}
              className={cn(
                'group relative flex h-full flex-col rounded-card border border-border-subtle bg-bg-surface/60 p-5 backdrop-blur-md',
                'transition-all duration-200 hover:-translate-y-1 hover:border-accent-cyan/40',
                'hover:shadow-[0_0_32px_-6px_rgba(6,182,212,0.35)]'
              )}
            >
              <div
                aria-hidden="true"
                className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-button bg-gradient-to-br from-accent-cyan/20 to-accent-violet/20 text-accent-cyan"
              >
                <Icon size={20} aria-hidden="true" />
              </div>
              <h4 className="font-display text-base font-semibold text-text-primary">
                {item.title}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                {item.description}
              </p>
            </motion.article>
          );
        })}
      </div>
    </motion.div>
  );
}