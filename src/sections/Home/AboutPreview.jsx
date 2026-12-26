import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Container from '@/components/common/Container.jsx';
import Section from '@/components/layout/Section.jsx';
import SectionHeading from '@/components/ui/SectionHeading.jsx';
import SectionGlow from '@/components/background/SectionGlow.jsx';
import GlassPanel from '@/components/ui/GlassPanel.jsx';
import { profile } from '@/data/profile.js';
import { variants, scrollReveal } from '@/lib/motion.js';

export default function AboutPreview() {
  // Use profile.about.body — was profile.about.paragraphs (removed)
  const previewParagraphs = (profile.about.body ?? []).slice(0, 2);

  return (
    <Section id="about-preview" aria-label="About preview" className="relative">
      <SectionGlow variant="corners" />

      <Container>
        <div className="grid gap-10 lg:grid-cols-5">
          <motion.div
            variants={variants.fadeUp}
            {...scrollReveal}
            className="lg:col-span-2"
          >
            <SectionHeading eyebrow="ABOUT ME" title="A brief introduction." />
            <p className="mt-4 text-sm text-text-secondary">
              {profile.headline}
            </p>
            <Link
              to="/about"
              className="group mt-6 inline-flex items-center gap-2 text-sm font-medium text-accent-cyan transition-colors hover:text-accent-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-black rounded"
            >
              Read the full story
              <ArrowRight
                size={14}
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-0.5"
              />
            </Link>
          </motion.div>

          <motion.div
            variants={variants.fadeUp}
            {...scrollReveal}
            className="lg:col-span-3"
          >
            <GlassPanel className="h-full">
              <div className="space-y-4">
                {previewParagraphs.map((paragraph, index) => (
                  <p
                    key={index}
                    className="text-base leading-relaxed text-text-secondary"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </GlassPanel>
          </motion.div>
        </div>
      </Container>
    </Section>
  );
}