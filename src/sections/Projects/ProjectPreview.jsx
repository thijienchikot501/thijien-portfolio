import { GraduationCap, LayoutDashboard, LineChart } from 'lucide-react';

/**
 * CSS/SVG preview panel used when no real screenshot is available.
 * If `image` is provided, render an <img> with object-cover instead.
 * Themed illustrations keep the card attractive without fabricating
 * screenshots of software that doesn't look like this yet.
 */
export default function ProjectPreview({ project }) {
  if (project.image) {
    return (
      <div className="project-preview relative aspect-video w-full overflow-hidden rounded-t-panel">
        <img
          src={project.image}
          alt={`${project.title} preview`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
        />
      </div>
    );
  }

  if (project.theme === 'education') {
    return (
      <div className="project-preview relative aspect-video w-full overflow-hidden rounded-t-panel bg-gradient-to-br from-accent-cyan/15 via-bg-surface to-accent-blue/10">
        <div className="absolute inset-0 opacity-25" style={{
          backgroundImage:
            'linear-gradient(to right, rgba(248,250,252,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(248,250,252,0.08) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }} />
        <div className="relative flex h-full items-center justify-center">
          <div className="rounded-2xl border border-border-subtle bg-bg-base/70 p-6 backdrop-blur-md">
            <GraduationCap size={44} className="text-accent-cyan" aria-hidden="true" />
          </div>
        </div>
        <div className="absolute right-3 top-3 rounded-full border border-border-subtle bg-bg-base/80 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-accent-cyan">
          Education platform
        </div>
      </div>
    );
  }

  if (project.theme === 'app-shell') {
    return (
      <div className="project-preview relative aspect-video w-full overflow-hidden rounded-t-panel bg-gradient-to-br from-accent-blue/15 via-bg-surface to-accent-violet/10">
        <div className="relative flex h-full items-center justify-center p-6">
          <div className="flex w-full max-w-[280px] items-center gap-3 rounded-xl border border-border-subtle bg-bg-base/70 p-4 backdrop-blur-md">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-accent-blue/25 to-accent-violet/25 text-accent-blue">
              <LayoutDashboard size={22} aria-hidden="true" />
            </div>
            <div className="flex-1 space-y-1.5">
              <div className="h-2 w-3/4 rounded-full bg-text-secondary/40" />
              <div className="h-1.5 w-1/2 rounded-full bg-text-secondary/25" />
              <div className="h-1.5 w-2/3 rounded-full bg-text-secondary/20" />
            </div>
          </div>
        </div>
        <div className="absolute right-3 top-3 rounded-full border border-border-subtle bg-bg-base/80 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-accent-blue">
          Full-stack app
        </div>
      </div>
    );
  }

  // Data-viz theme (default for data science projects)
  return (
    <div className="project-preview relative aspect-video w-full overflow-hidden rounded-t-panel bg-gradient-to-br from-accent-violet/15 via-bg-surface to-accent-cyan/10">
      <div className="relative flex h-full items-end justify-center gap-2 px-6 pb-6">
        {[35, 55, 40, 70, 60, 82, 75].map((h, i) => (
          <div
            key={i}
            className="w-6 rounded-t bg-gradient-to-t from-accent-violet/60 to-accent-cyan/70"
            style={{ height: `${h}%` }}
            aria-hidden="true"
          />
        ))}
      </div>
      <div className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-bg-base/80 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-accent-violet">
        <LineChart size={12} aria-hidden="true" />
        Data & ML
      </div>
    </div>
  );
}