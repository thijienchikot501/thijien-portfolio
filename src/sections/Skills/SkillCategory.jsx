import { motion } from 'framer-motion';
import { Brain, Code2, Database, Globe, LineChart, Wrench } from 'lucide-react';
import SkillItem from '@/sections/Skills/SkillItem.jsx';
import TiltCard from '@/components/interactions/TiltCard.jsx';
import { durations, easings } from '@/lib/motion.js';
import { cn } from '@/utils/cn.js';
import '@/sections/Skills/Skills.css';

const iconMap = { Code2, LineChart, Brain, Globe, Database, Wrench };

const card = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: durations.base, ease: easings.easeOut },
  },
};

export default function SkillCategory({ category }) {
  const Icon = iconMap[category.icon] ?? Code2;

  return (
    <motion.div variants={card} className="h-full">
      <TiltCard className="h-full">
        <article
          className={cn(
            'group relative flex h-full flex-col overflow-visible rounded-panel border border-border-subtle bg-bg-surface/55 p-6',
            'backdrop-blur-xl backdrop-saturate-150',
            'transition-all duration-300 hover:-translate-y-1 hover:border-accent-cyan/40',
            'hover:shadow-[0_0_40px_-8px_rgba(6,182,212,0.35)]'
          )}
        >
          {/* Header: icon + title */}
          <div className="flex items-start gap-4">
            <div
              aria-hidden="true"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-button bg-gradient-to-br from-accent-cyan/20 via-accent-blue/15 to-accent-violet/20 text-accent-cyan transition-transform duration-300 group-hover:scale-110"
            >
              <Icon size={20} aria-hidden="true" />
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="skill-category-title font-display text-base font-semibold leading-snug text-text-primary sm:text-lg">
                {category.title}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-text-secondary">
                {category.description}
              </p>
            </div>
          </div>

          {/* Divider */}
          <div
            aria-hidden="true"
            className="my-4 h-px w-full bg-gradient-to-r from-accent-cyan/20 via-border-subtle to-transparent"
          />

          {/* Chips */}
          <ul className="flex flex-wrap gap-2">
            {category.skills.map((skill) => (
              <SkillItem key={skill.name} skill={skill} />
            ))}
          </ul>
        </article>
      </TiltCard>
    </motion.div>
  );
}