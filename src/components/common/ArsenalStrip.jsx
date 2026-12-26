import {
  BookOpen,
  Box,
  Brain,
  Cloud,
  Code2,
  Cpu,
  Database,
  GitBranch,
  Github,
  Globe,
  LineChart,
  Server,
  Terminal,
  Wrench,
} from 'lucide-react';
import { useReducedMotion } from '@/hooks/useReducedMotion.js';
import { GithubIcon } from '@/components/common/BrandIcons.jsx';

/**
 * The "Project Arsenal" — an infinitely scrolling marquee of tech tools.
 *
 * - Sits between Skills and Projects on the homepage.
 * - Pure CSS animation (translateX 0 → -50% on a duplicated track).
 * - Pauses on hover.
 * - Under reduced-motion: renders as a static wrapped list.
 * - `aria-hidden` on the duplicated half so screen readers don't read it twice.
 */

// Tool list — extends the skills data with the tooling mentioned in the brief
const ARSENAL = [
  { label: 'Python', icon: Code2 },
  { label: 'JavaScript', icon: Code2 },
  { label: 'PHP', icon: Server },
  { label: 'SQL', icon: Database },
  { label: 'React', icon: Globe },
  { label: 'Laravel', icon: Server },
  { label: 'Tailwind CSS', icon: Wrench },
  { label: 'NumPy', icon: LineChart },
  { label: 'Pandas', icon: LineChart },
  { label: 'Scikit-learn', icon: Cpu },
  { label: 'Artificial Intelligence', icon: Brain },
  { label: 'Machine Learning', icon: Cpu },
  { label: 'Data Science', icon: LineChart },
  { label: 'Git', icon: GitBranch },
  { label: 'GitHub', icon: GithubIcon },
  { label: 'VS Code', icon: Terminal },
  { label: 'XAMPP', icon: Server },
  { label: 'Docker', icon: Box },
  { label: 'Vercel', icon: Cloud },
  { label: 'Database Design', icon: Database },
  { label: 'Responsive Web', icon: Globe },
  { label: 'Continuous Learning', icon: BookOpen },
];

function MarqueeItem({ item }) {
  const Icon = item.icon;
  return (
    <li className="inline-flex shrink-0 items-center gap-2 rounded-full border border-border-subtle bg-bg-surface/60 px-4 py-2 text-sm text-text-secondary backdrop-blur-md transition-colors hover:border-accent-cyan/50 hover:text-text-primary">
      <Icon size={14} aria-hidden="true" className="text-accent-cyan" />
      <span>{item.label}</span>
    </li>
  );
}

export default function ArsenalStrip() {
  const reduced = useReducedMotion();

  return (
    <section
      id="arsenal"
      aria-label="Project arsenal — tools and technologies"
      className="relative border-y border-border-subtle bg-bg-surface/30 py-6"
    >
      <div className="mb-4 mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-text-secondary/70">
          The Arsenal
        </p>
      </div>

      {reduced ? (
        // Reduced motion: static wrapped list
        <ul className="mx-auto flex max-w-6xl flex-wrap justify-center gap-2 px-5 sm:px-6 lg:px-8">
          {ARSENAL.map((item) => (
            <MarqueeItem key={item.label} item={item} />
          ))}
        </ul>
      ) : (
        // Animated marquee: two tracks, second aria-hidden so SR reads once
        <div
          className="group relative overflow-hidden"
          style={{
            maskImage:
              'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
            WebkitMaskImage:
              'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
          }}
        >
          <div className="marquee-track flex w-max items-center gap-2 group-hover:[animation-play-state:paused]">
            <ul className="flex items-center gap-2">
              {ARSENAL.map((item) => (
                <MarqueeItem key={item.label} item={item} />
              ))}
            </ul>
            <ul aria-hidden="true" className="flex items-center gap-2">
              {ARSENAL.map((item) => (
                <MarqueeItem key={`dup-${item.label}`} item={item} />
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* CSS keyframes scoped to this file via <style> */}
      <style>{`
        .marquee-track {
          animation: arsenal-marquee 60s linear infinite;
        }
        @keyframes arsenal-marquee {
          from { transform: translate3d(0, 0, 0); }
          to   { transform: translate3d(-50%, 0, 0); }
        }
        @media (prefers-reduced-motion: reduce) {
          .marquee-track {
            animation: none !important;
          }
        }
      `}</style>
    </section>
  );
}