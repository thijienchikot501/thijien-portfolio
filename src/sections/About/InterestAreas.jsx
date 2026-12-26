import { motion } from 'framer-motion';
import {
  BarChart3,
  Bot,
  Cpu,
  Database,
  LineChart,
  Sparkles,
} from 'lucide-react';
import { interestAreas } from '@/data/profile.js';
import { durations, easings } from '@/lib/motion.js';

const iconMap = {
  LineChart,
  Database,
  Bot,
  Sparkles,
  Cpu,
  BarChart3,
};

const card = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: durations.base, ease: easings.easeOut },
  },
};

export default function InterestAreas() {
  return (
    <div className="mt-16">
      {/* Sub-heading — fade-up on scroll */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: durations.base, ease: easings.easeOut }}
        className="mb-6"
      >
        <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-zinc-500">
          Areas of Interest
        </p>
        <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-zinc-50 sm:text-2xl">
          Fields I am actively exploring
        </h3>
      </motion.div>

      {/* 6 interest cards — each animates independently with stagger */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {interestAreas.map((area, index) => {
          const Icon = iconMap[area.icon] ?? Sparkles;

          return (
            <motion.article
              key={area.id}
              variants={card}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: index * 0.1 }}
              className="group relative flex h-full flex-col overflow-hidden rounded-card border border-white/10 bg-zinc-900/70 p-5 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-white/30 hover:shadow-[0_0_32px_-6px_rgba(255,255,255,0.15)]"
            >
              <div
                aria-hidden="true"
                className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-button bg-white/10 text-white transition-transform duration-200 group-hover:scale-110"
              >
                <Icon size={18} aria-hidden="true" />
              </div>

              <h4 className="font-display text-base font-semibold text-zinc-50">
                {area.title}
              </h4>

              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                {area.description}
              </p>

              <span
                aria-hidden="true"
                className="absolute inset-x-5 bottom-0 h-px origin-left scale-x-0 bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-500 group-hover:scale-x-100"
              />
            </motion.article>
          );
        })}
      </div>
    </div>
  );
}