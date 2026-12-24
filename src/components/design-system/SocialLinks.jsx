import { Mail } from 'lucide-react';
import { EMAIL, SOCIALS } from '../../data/site';
import { useClipboard } from '../../hooks/useClipboard';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';

export default function SocialLinks({ compact = false, className = '' }) {
  const { copied, error, copy } = useClipboard();

  const itemClass = compact
    ? 'focus-ring inline-flex items-center gap-2 rounded-sm px-3 py-2 text-sm text-muted transition-colors hover:text-primary'
    : 'focus-ring group flex flex-col items-center gap-2 rounded-md p-2 transition-colors';

  const iconBox = compact
    ? ''
    : 'flex h-12 w-12 items-center justify-center rounded-md glass-subtle hover-glow text-ink group-hover:text-primary transition-colors';

  const labelClass = compact
    ? ''
    : 'font-mono text-xs text-muted group-hover:text-primary transition-colors';

  return (
    <div
      className={`${compact ? 'flex flex-wrap items-center justify-center gap-2' : 'flex items-center justify-center gap-6'} ${className}`}
    >
      <button
        type="button"
        onClick={() => copy(EMAIL)}
        aria-label="Copy email address"
        className={itemClass}
      >
        <span className={iconBox}>
          <Mail className={compact ? 'h-4 w-4' : 'h-5 w-5'} />
        </span>
        {compact ? (
          <span className="sr-only sm:not-sr-only">Email</span>
        ) : (
          <span className={labelClass}>{copied ? 'Copied ✓' : error ? 'Copy failed' : 'Email'}</span>
        )}
      </button>

      <a
        href={SOCIALS.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LinkedIn"
        className={itemClass}
      >
        <span className={iconBox}>
          <LinkedInIcon className={compact ? 'h-4 w-4' : 'h-5 w-5'} />
        </span>
        {compact ? (
          <span className="sr-only sm:not-sr-only">LinkedIn</span>
        ) : (
          <span className={labelClass}>LinkedIn</span>
        )}
      </a>

      <a
        href={SOCIALS.github}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub"
        className={itemClass}
      >
        <span className={iconBox}>
          <GitHubIcon className={compact ? 'h-4 w-4' : 'h-5 w-5'} />
        </span>
        {compact ? (
          <span className="sr-only sm:not-sr-only">GitHub</span>
        ) : (
          <span className={labelClass}>GitHub</span>
        )}
      </a>

      {copied && compact && (
        <span role="status" aria-live="polite" className="font-mono text-xs text-primary">
          Copied ✓
        </span>
      )}
    </div>
  );
}
