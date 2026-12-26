import { motion } from 'framer-motion';
import Container from '@/components/common/Container.jsx';
import Section from '@/components/layout/Section.jsx';
import GlassPanel from '@/components/ui/GlassPanel.jsx';
import SectionGlow from '@/components/background/SectionGlow.jsx';
import InterestAreas from '@/sections/About/InterestAreas.jsx';
import TypewriterText from '@/components/effects/TypewriterText.jsx';
import {
  CinematicHeading,
  WordByWord,
  BlurToFocus,
} from '@/components/effects/CinematicText.jsx';
import { profile } from '@/data/profile.js';
import { variants, scrollReveal } from '@/lib/motion.js';

/**
 * About Me — cinematic typography.
 *
 * Sequence (in view):
 *   1. Eyebrow "ABOUT ME" — cinematic mask reveal
 *   2. Tagline — word-by-word stagger with emphasis on key concepts
 *   3. Photo — fade-up
 *   4. Intro body — typewriter with kinetic word emphasis + cursor
 *   5. Closing statement — blur-to-focus
 *   6. Interest cards — staggered reveal
 */

const TAGLINE_EMPHASIS = ['technology', 'intelligence', 'innovation'];

const BODY_EMPHASIS = [
  'ai',
  'data',
  'intelligence',
  'machine',
  'learning',
  'robotics',
  'generative',
];

export default function About() {
  return (
    <Section id="about" aria-label="About me" className="relative">
      <SectionGlow variant="corners" />

      <Container>
        {/* 1. Eyebrow — cinematic mask reveal */}
        <motion.div
          variants={variants.fadeUp}
          {...scrollReveal}
          className="overflow-hidden"
        >
          <motion.p
            initial={{ y: '100%', opacity: 0 }}
            whileInView={{ y: '0%', opacity: 1 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="font-mono text-xs uppercase tracking-[0.25em] text-zinc-500"
          >
            {profile.about.heading}
          </motion.p>
        </motion.div>

        {/* 2. Tagline — word-by-word stagger */}
        <WordByWord
          text={profile.about.tagline}
          as="h2"
          emphasisWords={TAGLINE_EMPHASIS}
          delay={0.15}
          className="mt-4 max-w-4xl font-display text-2xl font-bold leading-tight tracking-tight sm:text-3xl md:text-4xl lg:text-5xl"
        />

        {/* 3-4. Photo + typed body — 2-column layout */}
        <div className="mt-10 grid gap-8 lg:grid-cols-3">
          {/* Photo column */}
          <motion.div
            variants={variants.fadeUp}
            {...scrollReveal}
            className="lg:col-span-1"
          >
            <div className="relative mx-auto max-w-[280px] lg:mx-0 lg:max-w-none">
              <div className="relative aspect-[4/5] overflow-hidden rounded-panel border border-white/10 bg-zinc-900/70">
                <img
                  src="/images/profile.png"
                  alt="Thijien Chikot"
                  loading="lazy"
                  className="h-full w-full object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/60 to-transparent"
                />
              </div>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 -z-10 rounded-panel bg-white/[0.03] blur-2xl"
              />
            </div>
          </motion.div>

          {/* Typed body column */}
          <motion.div className="lg:col-span-2">
            <GlassPanel>
              <TypewriterText
                paragraphs={profile.about.body}
                emphasisWords={BODY_EMPHASIS}
                className="min-h-[320px]"
              />
            </GlassPanel>
          </motion.div>
        </div>

        {/* 5. Closing statement — blur-to-focus */}
        <motion.div
          variants={variants.fadeUp}
          {...scrollReveal}
          className="mt-10 flex justify-center"
        >
          <GlassPanel className="max-w-3xl">
            <BlurToFocus
              as="p"
              delay={0.15}
              className="text-center text-base font-medium leading-relaxed text-zinc-100"
            >
              {profile.about.closing}
            </BlurToFocus>
          </GlassPanel>
        </motion.div>

        {/* 6. Interest areas — staggered reveal (unchanged) */}
        <InterestAreas />
      </Container>
    </Section>
  );
}