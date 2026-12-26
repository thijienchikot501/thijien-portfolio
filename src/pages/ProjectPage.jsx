import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, ExternalLink } from 'lucide-react';
import Container from '@/components/common/Container.jsx';
import Section from '@/components/layout/Section.jsx';
import SectionGlow from '@/components/background/SectionGlow.jsx';
import ProjectPreview from '@/sections/Projects/ProjectPreview.jsx';
import { GithubIcon } from '@/components/common/BrandIcons.jsx';
import { categoryLabels, projects } from '@/data/projects.js';
import { durations, easings } from '@/lib/motion.js';

export default function ProjectPage() {
  const { id } = useParams();
  const project = projects.find((p) => p.id === id);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [id]);

  if (!project) {
    return (
      <Section
        id="project-not-found"
        aria-label="Project not found"
        className="relative min-h-[70vh] pt-28 md:pt-32"
      >
        <SectionGlow variant="corners" />
        <Container>
          <div className="flex flex-col items-start gap-6 py-16">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 rounded-button text-sm font-medium text-text-secondary transition-colors hover:text-accent-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-bg-base"
            >
              <ArrowLeft size={14} aria-hidden="true" />
              Back to Projects
            </Link>
            <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Project not found
            </h1>
            <p className="max-w-xl text-sm text-text-secondary">
              We couldn&apos;t find a project with that ID. Head back to the projects
              page to browse the full list.
            </p>
          </div>
        </Container>
      </Section>
    );
  }

  const currentIndex = projects.findIndex((p) => p.id === project.id);
  const prevProject = projects[currentIndex - 1];
  const nextProject = projects[currentIndex + 1];

  return (
    <Section
      id="project"
      aria-label={`${project.title} details`}
      className="relative pt-28 md:pt-32"
    >
      <SectionGlow variant="twin" />

      <Container>
        {/* Back link */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: durations.base, ease: easings.easeOut }}
        >
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 rounded-button text-sm font-medium text-text-secondary transition-colors hover:text-accent-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-bg-base"
          >
            <ArrowLeft size={14} aria-hidden="true" />
            Back to Projects
          </Link>
        </motion.div>

        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: durations.base, ease: easings.easeOut, delay: 0.05 }}
          className="mt-6 max-w-3xl"
        >
          <div className="flex flex-wrap gap-1.5">
            {project.categories.map((cat) => (
              <span
                key={cat}
                className="rounded-full border border-accent-cyan/25 bg-accent-cyan/10 px-2.5 py-1 text-[10px] font-medium uppercase tracking-wide text-accent-cyan"
              >
                {categoryLabels[cat] ?? cat}
              </span>
            ))}
          </div>
          <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-text-primary sm:text-4xl lg:text-5xl">
            {project.title}
          </h1>
          <div className="mt-4 flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-bg-base/50 px-3 py-1 text-xs font-medium text-text-secondary">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-accent-cyan/80"
              />
              {project.status}
            </span>
          </div>
        </motion.header>

        {/* Preview */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: durations.base, ease: easings.easeOut, delay: 0.1 }}
          className="mt-10 overflow-hidden rounded-panel border border-border-subtle"
        >
          <ProjectPreview project={project} />
        </motion.div>

        {/* Body */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: durations.base, ease: easings.easeOut, delay: 0.15 }}
          className="mt-12 grid gap-12 lg:grid-cols-3"
        >
          {/* Main column */}
          <div className="space-y-8 lg:col-span-2">
            <section>
              <h2 className="font-display text-sm font-semibold uppercase tracking-wide text-accent-cyan">
                Overview
              </h2>
              <p className="mt-3 text-base leading-relaxed text-text-secondary">
                {project.overview}
              </p>
            </section>

            <section>
              <h2 className="font-display text-sm font-semibold uppercase tracking-wide text-accent-cyan">
                Problem
              </h2>
              <p className="mt-3 text-base leading-relaxed text-text-secondary">
                {project.problem}
              </p>
            </section>

            {project.objectives?.length > 0 && (
              <section>
                <h2 className="font-display text-sm font-semibold uppercase tracking-wide text-accent-cyan">
                  Objectives
                </h2>
                <ul className="mt-3 space-y-2 text-base text-text-secondary">
                  {project.objectives.map((o) => (
                    <li key={o} className="flex gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-cyan/70"
                      />
                      <span>{o}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {project.features?.length > 0 && (
              <section>
                <h2 className="font-display text-sm font-semibold uppercase tracking-wide text-accent-cyan">
                  Key Features
                </h2>
                <ul className="mt-3 space-y-2 text-base text-text-secondary">
                  {project.features.map((f) => (
                    <li key={f} className="flex gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-violet/70"
                      />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>

          {/* Sidebar */}
          <aside className="space-y-8">
            <div className="rounded-panel border border-border-subtle bg-bg-surface/55 p-6 backdrop-blur-xl">
              <h2 className="font-display text-sm font-semibold uppercase tracking-wide text-accent-cyan">
                Technology Stack
              </h2>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-border-subtle bg-bg-base/40 px-2 py-0.5 text-xs font-medium text-text-secondary"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {(project.githubUrl || project.liveUrl) && (
              <div className="space-y-2">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-between gap-2 rounded-button border border-border-subtle bg-bg-surface/50 px-4 py-2.5 text-sm font-medium text-text-secondary transition-colors hover:border-accent-cyan/50 hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-bg-base"
                  >
                    <span className="inline-flex items-center gap-2">
                      <GithubIcon size={14} aria-hidden="true" />
                      GitHub Repository
                    </span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-between gap-2 rounded-button bg-gradient-to-r from-accent-cyan via-accent-blue to-accent-violet px-4 py-2.5 text-sm font-semibold text-text-primary shadow-[0_0_16px_-4px_rgba(6,182,212,0.4)] transition-all hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-bg-base"
                  >
                    <span className="inline-flex items-center gap-2">
                      <ExternalLink size={14} aria-hidden="true" />
                      Live Demo
                    </span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                )}
              </div>
            )}
          </aside>
        </motion.div>

        {/* Prev / Next navigation */}
        <motion.nav
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: durations.base, ease: easings.easeOut, delay: 0.2 }}
          aria-label="Project navigation"
          className="mt-16 flex flex-col gap-3 border-t border-border-subtle pt-8 sm:flex-row sm:items-center sm:justify-between"
        >
          {prevProject ? (
            <Link
              to={`/projects/${prevProject.id}`}
              className="group inline-flex items-center gap-2 rounded-button text-sm text-text-secondary transition-colors hover:text-accent-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-bg-base"
            >
              <ArrowLeft
                size={14}
                aria-hidden="true"
                className="transition-transform group-hover:-translate-x-0.5"
              />
              <span>
                <span className="block text-[10px] uppercase tracking-widest opacity-70">
                  Previous
                </span>
                <span className="block font-medium">{prevProject.title}</span>
              </span>
            </Link>
          ) : (
            <span />
          )}

          {nextProject && (
            <Link
              to={`/projects/${nextProject.id}`}
              className="group inline-flex items-center gap-2 rounded-button text-right text-sm text-text-secondary transition-colors hover:text-accent-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-bg-base sm:ml-auto"
            >
              <span>
                <span className="block text-[10px] uppercase tracking-widest opacity-70">
                  Next
                </span>
                <span className="block font-medium">{nextProject.title}</span>
              </span>
              <ArrowUpRight
                size={14}
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          )}
        </motion.nav>
      </Container>
    </Section>
  );
}