import { motion } from 'framer-motion';
import Container from '@/components/common/Container.jsx';
import Section from '@/components/layout/Section.jsx';
import GlassPanel from '@/components/ui/GlassPanel.jsx';
import SectionGlow from '@/components/background/SectionGlow.jsx';
import PhilosophyCard from '@/sections/Philosophy/PhilosophyCard.jsx';
import TypewriterText from '@/components/effects/TypewriterText.jsx';
import { engineeringPrinciples, philosophy } from '@/data/philosophy.js';
import { variants, scrollReveal } from '@/lib/motion.js';

/* ============================================================
   Statement — character-by-character droplet reveal
   ============================================================ */

const charContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.025,
      delayChildren: 0.05,
    },
  },
};

const charItem = {
  hidden: {
    opacity: 0,
    y: 24,
    filter: 'blur(8px)',
    scaleY: 0.7,
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    scaleY: 1,
    transition: {
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

/* ============================================================
   Principles grid — staggered reveal (unchanged)
   ============================================================ */

const grid = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};

export default function Philosophy() {
  const statementChars = Array.from(philosophy.statement);

  return (
    <Section id="philosophy" aria-label="Engineering philosophy" className="relative">
      <SectionGlow variant="duel" />

      <Container>
        {/* Eyebrow */}
        <motion.p
          variants={variants.fadeUp}
          {...scrollReveal}
          className="mx-auto max-w-4xl text-center font-mono text-xs uppercase tracking-[0.25em] text-accent-cyan"
        >
          {philosophy.heading}
        </motion.p>

        {/* Statement — char-by-char droplet reveal */}
        <motion.h2
          variants={charContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          className="mx-auto mt-3 max-w-4xl text-center font-display text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl"
          aria-label={philosophy.statement}
        >
          {statementChars.map((char, i) => (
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
        </motion.h2>

        {/* Intro — automatic typewriter with silver cursor */}
        <motion.div
          variants={variants.fadeUp}
          {...scrollReveal}
          className="mt-10 flex justify-center"
        >
          <GlassPanel className="max-w-3xl">
            <TypewriterText
              paragraphs={philosophy.intro}
              className="min-h-[180px]"
            />
          </GlassPanel>
        </motion.div>

        {/* 6 principle cards */}
        <motion.div
          variants={grid}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-14"
        >
          <h3 className="text-center font-display text-xl font-semibold tracking-tight sm:text-2xl">
            Principles
          </h3>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {engineeringPrinciples.map((principle) => (
              <PhilosophyCard key={principle.id} principle={principle} />
            ))}
          </div>
        </motion.div>
      </Container>
    </Section>
  );
}