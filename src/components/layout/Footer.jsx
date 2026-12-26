import { Link } from 'react-router-dom';
import { GithubIcon, LinkedinIcon } from '@/components/common/BrandIcons.jsx';
import SocialLinks from '@/components/common/SocialLinks.jsx';
import LocalTime from '@/components/effects/LocalTime.jsx';
import { navItems } from '@/data/navigation.js';
import { siteConfig } from '@/data/site.js';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-border-subtle bg-bg-base/80">
      <div className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <p className="font-display text-base font-bold tracking-wide text-text-primary">
              {siteConfig.name.toUpperCase()}
            </p>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-text-secondary">
              Aspiring AI &amp; Data Scientist · Computer Science Student at Mount Kenya University.
            </p>
          </div>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-text-secondary/70">
              Navigate
            </p>
            <ul className="mt-3 space-y-1.5">
              {navItems.map((item) => (
                <li key={item.id}>
                  <Link
                    to={item.to}
                    className="rounded text-sm text-text-secondary transition-colors hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-bg-base"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-text-secondary/70">
              Connect
            </p>
            <SocialLinks className="mt-3" size="sm" />
            <ul className="mt-4 space-y-1.5 text-sm">
              <li>
                <a
                  href={siteConfig.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-text-secondary transition-colors hover:text-text-primary"
                >
                  <GithubIcon size={14} aria-hidden="true" />
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-text-secondary transition-colors hover:text-text-primary"
                >
                  <LinkedinIcon size={14} aria-hidden="true" />
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="text-text-secondary transition-colors hover:text-text-primary"
                >
                  {siteConfig.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="my-8 h-px w-full bg-gradient-to-r from-transparent via-border-subtle to-transparent"
        />

        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-text-secondary">
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <LocalTime />
        </div>
      </div>
    </footer>
  );
}