import { Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '@/components/common/BrandIcons.jsx';
import { siteConfig } from '@/data/site.js';
import { cn } from '@/utils/cn.js';

const links = [
  { label: 'GitHub', href: siteConfig.github, icon: GithubIcon, external: true },
  { label: 'LinkedIn', href: siteConfig.linkedin, icon: LinkedinIcon, external: true },
  { label: 'Email', href: `mailto:${siteConfig.email}`, icon: Mail, external: false },
];

/**
 * Row of icon-only social links.
 * Used in the hero and (later) in the footer.
 */
export default function SocialLinks({ className, size = 'md' }) {
  const box = size === 'sm' ? 'h-9 w-9' : 'h-11 w-11';
  const icon = size === 'sm' ? 16 : 18;

  return (
    <ul className={cn('flex items-center gap-3', className)}>
      {links.map(({ label, href, icon: Icon, external }) => (
        <li key={label}>
          <a
            href={href}
            aria-label={label}
            title={label}
            {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            className={cn(
              box,
              'inline-flex items-center justify-center rounded-full border border-border-subtle bg-bg-surface/50 text-text-secondary',
              'transition-all duration-200 hover:-translate-y-0.5 hover:border-accent-cyan/60 hover:text-accent-cyan hover:shadow-[0_0_20px_rgba(6,182,212,0.25)]',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-bg-base'
            )}
          >
            <Icon size={icon} aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}