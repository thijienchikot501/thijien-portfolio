import { Download, ExternalLink, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import { siteConfig } from '@/data/site.js';
import { cn } from '@/utils/cn.js';

/**
 * CVButton — context-aware CV action.
 *
 * Reads `siteConfig.cv.mode`:
 *   'download' → shows Download My CV + View CV (needs real PDF)
 *   'request'  → shows "Request CV" link to contact form
 *   'disabled' → shows disabled "CV coming soon" placeholder
 *
 * Falls back to 'disabled' if `available` is false and mode is 'download'.
 */
export default function CVButton({ className }) {
  const cv = siteConfig.cv ?? {};
  const mode = cv.mode ?? (cv.available ? 'download' : 'disabled');

  /* ---------- Mode: Request CV (functional without a PDF) ---------- */
  if (mode === 'request') {
    const href = cv.requestHref ?? '/contact';
    const isInternal = href.startsWith('/');

    const content = (
      <>
        <Mail size={16} aria-hidden="true" />
        {cv.requestLabel ?? 'Request CV'}
      </>
    );

    const commonClass =
      'inline-flex items-center gap-2 rounded-button bg-white px-5 py-3 text-sm font-semibold text-black shadow-[0_0_24px_rgba(255,255,255,0.15)] transition-all duration-200 hover:bg-zinc-100 hover:shadow-[0_0_32px_rgba(255,255,255,0.3)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-black';

    return (
      <div className={cn('flex flex-col items-start gap-2', className)}>
        <div className="flex flex-wrap items-center gap-3">
          {isInternal ? (
            <Link to={href} className={commonClass}>
              {content}
            </Link>
          ) : (
            <a
              href={href}
              className={commonClass}
              {...(href.startsWith('mailto:') ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
            >
              {content}
            </a>
          )}

          {/* Secondary: direct email fallback */}
          <a
            href={`mailto:${siteConfig.email}?subject=${encodeURIComponent(
              cv.requestEmailSubject ?? 'CV Request'
            )}`}
            className="inline-flex items-center gap-2 rounded-button border border-white/20 bg-zinc-900/70 px-4 py-3 text-sm font-medium text-zinc-50 backdrop-blur-md transition-all duration-200 hover:border-white/40 hover:bg-zinc-900/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          >
            <Mail size={16} aria-hidden="true" />
            Email
          </a>
        </div>

        {cv.requestSubtitle && (
          <p className="text-xs text-zinc-400">{cv.requestSubtitle}</p>
        )}
      </div>
    );
  }

  /* ---------- Mode: Download (needs real PDF at /documents/{fileName}) ---------- */
  if (mode === 'download' && cv.available) {
    const href = `/documents/${cv.fileName}`;

    return (
      <div className={cn('flex flex-wrap items-center gap-3', className)}>
        <a
          href={href}
          download={cv.fileName}
          className="inline-flex items-center gap-2 rounded-button bg-white px-5 py-3 text-sm font-semibold text-black shadow-[0_0_24px_rgba(255,255,255,0.15)] transition-all duration-200 hover:bg-zinc-100 hover:shadow-[0_0_32px_rgba(255,255,255,0.3)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
        >
          <Download size={16} aria-hidden="true" />
          {cv.downloadLabel ?? 'Download My CV'}
        </a>
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-button border border-white/20 bg-zinc-900/70 px-4 py-3 text-sm font-medium text-zinc-50 backdrop-blur-md transition-all duration-200 hover:border-white/40 hover:bg-zinc-900/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
        >
          <ExternalLink size={16} aria-hidden="true" />
          {cv.viewLabel ?? 'View CV'}
        </a>
      </div>
    );
  }

  /* ---------- Mode: Disabled (default fallback) ---------- */
  return (
    <div className={cn('flex flex-wrap items-center gap-3', className)}>
      <button
        type="button"
        disabled
        aria-disabled="true"
        className="inline-flex cursor-not-allowed items-center gap-2 rounded-button border border-border-subtle bg-bg-surface/60 px-5 py-3 text-sm font-semibold text-text-secondary opacity-70 backdrop-blur-md"
      >
        <Download size={16} aria-hidden="true" />
        {cv.placeholderLabel ?? 'CV coming soon'}
      </button>
      <span className="sr-only">CV not yet available</span>
    </div>
  );
}