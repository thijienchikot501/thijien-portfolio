import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Container from '@/components/common/Container.jsx';
import Section from '@/components/layout/Section.jsx';
import SectionHeading from '@/components/ui/SectionHeading.jsx';
import SectionGlow from '@/components/background/SectionGlow.jsx';
import ProjectCard from '@/sections/Projects/ProjectCard.jsx';
import { categoryLabels, projects } from '@/data/projects.js';
import { easings } from '@/lib/motion.js';

const grid = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};

export default function Projects() {
  const [filter, setFilter] = useState('all');

  const categories = useMemo(() => {
    const set = new Set();
    projects.forEach((p) => p.categories.forEach((c) => set.add(c)));
    return ['all', ...Array.from(set)];
  }, []);

  const filtered = useMemo(
    () => (filter === 'all' ? projects : projects.filter((p) => p.categories.includes(filter))),
    [filter]
  );

  return (
    <Section id="projects" aria-label="Featured projects" className="relative">
      <SectionGlow variant="twin" />

      <Container>
        <SectionHeading
          eyebrow="WHAT I'VE BUILT"
          title="Featured Projects"
          subtitle="Explore selected projects where I apply programming, software engineering, data analysis and emerging technologies to develop practical solutions."
        />

        {/* Filter pills */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="mt-8 flex flex-wrap gap-2"
        >
          {categories.map((cat) => {
            const isActive = filter === cat;
            const label = cat === 'all' ? 'All Projects' : categoryLabels[cat] ?? cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setFilter(cat)}
                className={`relative rounded-full border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950 ${
                  isActive
                    ? 'border-white/60 bg-white/10 text-white'
                    : 'border-white/10 bg-zinc-900/50 text-zinc-400 hover:border-white/25 hover:text-white'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* Grid */}
        <motion.div
          variants={grid}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
          className="mt-8 grid gap-6 md:grid-cols-2"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3, ease: easings.easeOut }}
              >
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <p className="mt-8 text-center text-sm text-zinc-400">
            No projects match this filter yet.
          </p>
        )}
      </Container>
    </Section>
  );
}