import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Mail } from 'lucide-react';
import Container from '@/components/common/Container.jsx';
import Section from '@/components/layout/Section.jsx';
import SectionGlow from '@/components/background/SectionGlow.jsx';
import { variants, scrollReveal } from '@/lib/motion.js';

/**
 * Homepage contact call-to-action.
 * Links to the full Contact page at /contact.
 */
export default function ContactCTA() {
  return (
    <Section id="contact-cta" aria-label="Contact call to action" className="relative">
      <SectionGlow variant="duel" />

      <Container>
        <motion.div
          variants={variants.fadeUp}
          {...scrollReveal}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-accent-cyan">
            LET&apos;S CONNECT
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Have a project, opportunity, or idea in mind?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-text-secondary">
            I&apos;m always open to meaningful conversations — internships,
            collaborations, or just talking about software, data and AI.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 rounded-button bg-gradient-to-r from-accent-cyan via-accent-blue to-accent-violet px-5 py-3 text-sm font-semibold text-text-primary shadow-[0_0_24px_rgba(6,182,212,0.25)] transition-all duration-200 hover:brightness-110 hover:shadow-[0_0_32px_rgba(6,182,212,0.4)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-bg-base"
            >
              <Mail size={16} aria-hidden="true" />
              Get in Touch
              <ArrowRight
                size={16}
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        </motion.div>
      </Container>
    </Section>
  );
}