import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  AlertTriangle,
  ArrowUpRight,
  BarChart3,
  Brain,
  CheckCircle2,
  ExternalLink,
  FileText,
  Layers,
  Sparkles,
  TrendingUp,
  Users,
} from 'lucide-react';
import { GithubIcon } from '@/components/common/BrandIcons.jsx';
import ProjectPreview from '@/sections/Projects/ProjectPreview.jsx';
import { categoryLabels } from '@/data/projects.js';
import { durations, easings } from '@/lib/motion.js';
import { cn } from '@/utils/cn.js';
import { useReducedMotion } from '@/hooks/useReducedMotion.js';

const iconMap = {
  Brain,
  FileText,
  Users,
  CheckCircle2,
  AlertCircle,
  AlertTriangle,
  TrendingUp,
  Layers,
  BarChart3,
  Sparkles,
};

const MAX_TECH_PILLS = 4;

const card = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: durations.base, ease: easings.easeOut },
  },
};

export default function ProjectCard({ project, featured = false }) {
  const projectUrl = `/projects/${project.id}`;
  const cardRef = useRef(null);
  const reduced = useReducedMotion();
  const [transcriptIdx, setTranscriptIdx] = useState(0);

  const onPointerMove = (e) => {
    if (reduced) return;
    if (e.pointerType !== 'mouse') return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    el.style.setProperty('--spot-x', `${x}%`);
    el.style.setProperty('--spot-y', `${y}%`);
    el.style.setProperty('--tilt-x', `${-(y / 100 - 0.5) * 6}deg`);
    el.style.setProperty('--tilt-y', `${(x / 100 - 0.5) * 6}deg`);
  };

  const onPointerLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty('--tilt-x', '0deg');
    el.style.setProperty('--tilt-y', '0deg');
  };

  const visibleTech = project.technologies.slice(0, MAX_TECH_PILLS);
  const overflowCount = project.technologies.length - visibleTech.length;

  const transcripts = project.interactions?.transcripts ?? [];
  const activeTranscript = transcripts[transcriptIdx] ?? null;
  const TranscriptIcon = activeTranscript
    ? iconMap[activeTranscript.icon] ?? Sparkles
    : null;

  const cycleTranscript = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (transcripts.length === 0) return;
    setTranscriptIdx((i) => (i + 1) % transcripts.length);
  };

  return (
    <motion.article
      ref={cardRef}
      variants={card}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className={cn(
        'group relative flex h-full flex-col overflow-hidden rounded-2xl',
        'border border-white/10 bg-zinc-900/50 backdrop-blur-xl',
        'transition-[transform,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]',
        'hover:border-white/25 hover:shadow-[0_20px_60px_-20px_rgba(0,0,0,0.8)]',
        'will-change-transform',
        featured && 'md:col-span-2'
      )}
      style={{
        transform: reduced
          ? undefined
          : 'perspective(900px) rotateX(var(--tilt-x, 0deg)) rotateY(var(--tilt-y, 0deg))',
        transformStyle: 'preserve-3d',
      }}
    >
      {/* Cursor-following spotlight */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            'radial-gradient(360px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgba(255,255,255,0.06), transparent 55%)',
        }}
      />

      {/* Interactive media stage */}
      <button
        type="button"
        onClick={cycleTranscript}
        aria-label={
          transcripts.length > 0
            ? `Cycle preview state for ${project.title}`
            : `${project.title} preview`
        }
        className="relative block aspect-[16/10] w-full overflow-hidden rounded-t-2xl border-b border-white/10 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950"
      >
        <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.03]">
          <ProjectPreview project={project} />
        </div>

        {/* Interactive transcript overlay */}
        {activeTranscript && (
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-3 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4 pt-8"
            aria-hidden="true"
          >
            <div className="flex items-center gap-2">
              {TranscriptIcon && (
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-md border border-white/20 bg-zinc-950/80 text-zinc-200 backdrop-blur-sm">
                  <TranscriptIcon size={12} aria-hidden="true" />
                </span>
              )}
              <div>
                <div className="font-mono text-[9px] uppercase tracking-widest text-zinc-400">
                  {activeTranscript.tag}
                </div>
                <div className="mt-0.5 text-xs font-medium text-zinc-100">
                  {activeTranscript.body}
                </div>
              </div>
            </div>
            <span className="rounded-md border border-white/15 bg-zinc-950/80 px-2 py-0.5 font-mono text-[9px] uppercase tracking-widest text-zinc-300 backdrop-blur-sm">
              {transcriptIdx + 1} / {transcripts.length}
            </span>
          </div>
        )}
      </button>

      {/* Content */}
      <div className="relative z-10 flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-display text-lg font-semibold leading-snug text-zinc-50">
            <Link
              to={projectUrl}
              className="rounded transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950"
            >
              {project.title}
            </Link>
          </h3>
          {project.year && (
            <span className="shrink-0 font-mono text-[11px] tabular-nums text-zinc-500">
              {project.year}
            </span>
          )}
        </div>

        <p className="line-clamp-2 text-sm leading-relaxed text-zinc-400">
          {project.shortDescription}
        </p>

        <div className="flex flex-wrap gap-1.5">
          {visibleTech.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-white/10 bg-zinc-950/60 px-2 py-0.5 text-[11px] font-medium text-zinc-400"
            >
              {tech}
            </span>
          ))}
          {overflowCount > 0 && (
            <span className="rounded-md border border-white/10 bg-zinc-950/60 px-2 py-0.5 text-[11px] font-medium text-zinc-500">
              +{overflowCount}
            </span>
          )}
        </div>

        <div className="mt-auto border-t border-white/5 pt-3">
          <div className="flex items-center justify-between gap-2">
            <Link
              to={projectUrl}
              className="group/btn inline-flex items-center gap-1.5 rounded text-sm font-medium text-zinc-50 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950"
            >
              View Project
              <ArrowUpRight
                size={14}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
              />
            </Link>

            <div className="flex items-center gap-2">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  aria-label={`${project.title} live demo`}
                  className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-zinc-950/60 px-2.5 py-1 text-[11px] font-medium text-zinc-300 transition-colors hover:border-white/25 hover:text-zinc-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950"
                >
                  <ExternalLink size={12} aria-hidden="true" />
                  Live
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  aria-label={`${project.title} GitHub repository`}
                  className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-zinc-950/60 px-2.5 py-1 text-[11px] font-medium text-zinc-300 transition-colors hover:border-white/25 hover:text-zinc-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950"
                >
                  <GithubIcon size={12} aria-hidden="true" />
                  GitHub
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}