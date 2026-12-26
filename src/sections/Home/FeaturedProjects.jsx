import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Container from '@/components/common/Container.jsx';
import Section from '@/components/layout/Section.jsx';
import SectionHeading from '@/components/ui/SectionHeading.jsx';
import SectionGlow from '@/components/background/SectionGlow.jsx';
import ProjectCard from '@/sections/Projects/ProjectCard.jsx';
import { projects } from '@/data/projects.js';

const grid = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};

/**
 * Featured Projects — homepage section showing the first 3 projects.
 * Every card links to /projects/:id.
 * "View All Projects →" links to /projects (full grid with filters).
 */
export default function FeaturedProjects() {
  const featured = projects.slice(0, 3);

  return (
    <Section id="featured-projects" aria-label="Featured projects" className="relative">
      <SectionGlow variant="twin" />

      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="SELECTED WORK"
            title="Featured Projects"
            subtitle="A snapshot of projects where I apply software engineering, data analysis and emerging AI technologies to solve practical problems."
          />

          <Link
            to="/projects"
            className="group inline-flex shrink-0 items-center gap-2 rounded-button border border-border-subtle bg-bg-surface/50 px-4 py-2 text-sm font-medium text-text-secondary transition-colors hover:border-accent-cyan/50 hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-bg-base"
          >
            View All Projects
            <ArrowRight
              size={14}
              aria-hidden="true"
              className="transition-transform group-hover:translate-x-0.5"
            />
          </Link>
        </div>

        <motion.div
          variants={grid}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
          className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {featured.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </motion.div>
      </Container>
    </Section>
  );
}