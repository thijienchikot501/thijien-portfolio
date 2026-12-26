import { motion } from 'framer-motion';
import { Calendar, GraduationCap } from 'lucide-react';
import { fadeUp, scrollReveal } from '@/animations/variants.js';
import { easings } from '@/animations/transitions.js';

/**
 * EducationCard — with the same premium animations as About.jsx.
 *
 * Animations layered:
 *   1. Card container — fade-up on scroll
 *   2. Timeline rail — progressive draw (scaleY 0 → 1)
 *   3. Institution name — character-by-character droplet reveal
 *   4. Programme, dates, description — fade-up on scroll (staggered)
 *   5. Icon marker — subtle pulse
 *   6. Status dot — pulse ring
 */

const charContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.03,
      delayChildren: 0.1,
    },
  },
};

const charItem = {
  hidden: {
    opacity: 0,
    y: 20,
    filter: 'blur(6px)',
    scaleY: 0.8,
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    scaleY: 1,
    transition: {
      duration: 0.5,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

const fadeUpSoft = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: easings.easeOut,
    },
  },
};

const staggerParent = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
};

export default function EducationCard({ entry }) {
  const titleChars = Array.from(entry.institution);

  return (
    <motion.article variants={fadeUp} {...scrollReveal} className="relative">
      {/* Timeline rail — animated draw from top to bottom */}
      <motion.div
        aria-hidden="true"
        initial={{ scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.8, ease: easings.easeOut, delay: 0.15 }}
        style={{ transformOrigin: 'top' }}
        className="absolute left-6 top-14 hidden h-[calc(100%-3.5rem)] w-px bg-gradient-to-b from-white/40 via-white/15 to-transparent sm:block"
      />

      <div className="relative flex gap-4 sm:gap-6">
        {/* Icon marker — pulse ring + white glow */}
        <motion.div
          aria-hidden="true"
          initial={{ scale: 0.6, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: easings.easeOut, delay: 0.1 }}
          className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/10 bg-zinc-900/70 text-white shadow-[0_0_24px_rgba(255,255,255,0.15)] backdrop-blur-md"
        >
          <GraduationCap size={20} aria-hidden="true" />
        </motion.div>

        {/* Card body */}
        <div className="flex-1 rounded-card border border-white/10 bg-zinc-900/70 p-5 backdrop-blur-md sm:p-6">
          {/* Top row: institution + programme + status pill */}
          <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0 flex-1">
              {/* Institution name — character-by-character reveal */}
              <motion.h3
                variants={charContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.4 }}
                className="font-display text-lg font-semibold text-zinc-50 sm:text-xl"
                aria-label={entry.institution}
              >
                {titleChars.map((char, i) => (
                  <motion.span
                    key={`${char}-${i}`}
                    variants={charItem}
                    aria-hidden="true"
                    className="inline-block"
                    style={{
                      transformOrigin: '50% 100%',
                      willChange: 'transform, opacity, filter',
                    }}
                  >
                    {char === ' ' ? '\u00A0' : char}
                  </motion.span>
                ))}
              </motion.h3>

              {/* Programme — fade-up after the title */}
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.5, ease: easings.easeOut, delay: 0.6 }}
                className="mt-1 text-sm font-medium text-zinc-300"
              >
                {entry.programme}
              </motion.p>
            </div>

            {/* Status pill — fades in after the title */}
            <motion.span
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, ease: easings.easeOut, delay: 0.7 }}
              className="mt-2 inline-flex items-center gap-1.5 self-start rounded-full border border-white/25 bg-white/5 px-3 py-1 text-xs font-medium text-zinc-200 sm:mt-0"
            >
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.9)]"
              />
              {entry.status}
            </motion.span>
          </div>

          {/* Date range — fade-up */}
          <motion.div
            variants={staggerParent}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
            className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-zinc-300"
          >
            <motion.span variants={fadeUpSoft} className="inline-flex items-center gap-2">
              <Calendar size={14} aria-hidden="true" className="text-zinc-200" />
              <span>
                {entry.startYear} – {entry.expectedGraduationYear}
              </span>
            </motion.span>
            <motion.span variants={fadeUpSoft} className="text-zinc-400/60">
              ·
            </motion.span>
            <motion.span variants={fadeUpSoft}>
              Expected graduation {entry.expectedGraduationYear}
            </motion.span>
          </motion.div>

          {/* Description — fade-up */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, ease: easings.easeOut, delay: 0.4 }}
            className="mt-4 text-sm leading-relaxed text-zinc-400"
          >
            {entry.description}
          </motion.p>
        </div>
      </div>
    </motion.article>
  );
}