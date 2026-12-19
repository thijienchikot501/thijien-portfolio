import { MotionConfig } from 'framer-motion';
import Container from '@/components/common/Container.jsx';
import Section from '@/components/layout/Section.jsx';
import Button from '@/components/ui/Button.jsx';
import GlassPanel from '@/components/ui/GlassPanel.jsx';
import { siteConfig } from '@/data/site.js';

/**
 * Phase 2 foundation screen.
 * Confirms the app, design tokens, Framer Motion and primitives work together.
 * Real sections are composed here in Phase 3.
 */
export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <main className="min-h-screen bg-bg-base text-text-primary">
        <Section className="flex min-h-screen items-center">
          <Container className="w-full">
            <div className="flex flex-col items-center gap-10 text-center">
              <div className="flex flex-col items-center gap-3">
                <span
                  className="inline-flex h-16 w-16 items-center justify-center rounded-full border border-border-subtle bg-bg-surface font-display text-xl font-bold text-accent-cyan shadow-[0_0_40px_rgba(6,182,212,0.25)]"
                  aria-hidden="true"
                >
                  TC
                </span>
                <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
                  {siteConfig.name}
                </h1>
                <p className="max-w-xl text-text-secondary">
                  {siteConfig.role}
                </p>
              </div>

              <GlassPanel className="w-full max-w-md">
                <p className="font-mono text-sm text-text-secondary">
                  Phase 2 foundation is live.
                </p>
                <p className="mt-2 text-sm text-text-secondary">
                  Vite · React · Tailwind CSS v4 · Framer Motion · Lucide React
                </p>
              </GlassPanel>

              <div className="flex flex-wrap items-center justify-center gap-3">
                <Button as="a" href={siteConfig.github} target="_blank" rel="noreferrer">
                  GitHub
                </Button>
                <Button
                  as="a"
                  href={siteConfig.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  variant="secondary"
                >
                  LinkedIn
                </Button>
              </div>
            </div>
          </Container>
        </Section>
      </main>
    </MotionConfig>
  );
}