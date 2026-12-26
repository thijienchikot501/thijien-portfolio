import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, Mail, MapPin } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '@/components/common/BrandIcons.jsx';
import { durations, easings } from '@/lib/motion.js';
import { cn } from '@/utils/cn.js';

const iconMap = { Mail, MapPin, Github: GithubIcon, Linkedin: LinkedinIcon };

const card = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: durations.base, ease: easings.easeOut },
  },
};

export default function ContactCard({ cardData }) {
  const { icon, label, value, action, copyable } = cardData;
  const Icon = iconMap[icon] ?? Mail;
  const [copied, setCopied] = useState(false);

  const copyToClipboard = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(value);
      } else {
        // Fallback for browsers without Clipboard API
        const textarea = document.createElement('textarea');
        textarea.value = value;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Silent — copy failure shouldn't spam the user
    }
  };

  return (
    <motion.article
      variants={card}
      className={cn(
        'group relative flex flex-col rounded-card border border-border-subtle bg-bg-surface/55 p-5 backdrop-blur-xl',
        'transition-all duration-300 hover:-translate-y-0.5 hover:border-accent-cyan/40',
        'hover:shadow-[0_0_32px_-8px_rgba(6,182,212,0.35)]'
      )}
    >
      <div className="flex items-start gap-3">
        <div
          aria-hidden="true"
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-button bg-gradient-to-br from-accent-cyan/20 via-accent-blue/15 to-accent-violet/20 text-accent-cyan"
        >
          <Icon size={18} aria-hidden="true" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-text-secondary/70">
            {label}
          </p>
          <p className="mt-1 break-all text-sm font-medium text-text-primary">
            {value}
          </p>
        </div>
        {copyable && (
          <button
            type="button"
            onClick={copyToClipboard}
            aria-label={copied ? 'Email copied to clipboard' : `Copy ${label}`}
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-button border border-border-subtle bg-bg-base/50 text-text-secondary transition-colors hover:border-accent-cyan/50 hover:text-accent-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-bg-base"
          >
            {copied ? (
              <Check size={14} aria-hidden="true" className="text-accent-cyan" />
            ) : (
              <Copy size={14} aria-hidden="true" />
            )}
          </button>
        )}
      </div>

      {action && action.type !== 'none' && (
        <div className="mt-4">
          {action.type === 'mailto' && (
            <a
              href={`mailto:${action.to}`}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-cyan transition-colors hover:text-accent-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-bg-base rounded"
            >
              {action.label} →
            </a>
          )}
          {action.type === 'link' && (
            <a
              href={action.href}
              {...(action.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-cyan transition-colors hover:text-accent-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-bg-base rounded"
            >
              {action.label} →
            </a>
          )}
        </div>
      )}
    </motion.article>
  );
}