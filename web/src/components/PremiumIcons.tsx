import type { ReactNode } from 'react';

export type IconTone = 'amber' | 'emerald' | 'neutral';

const TONE_MAP: Record<IconTone, { bg: string; border: string; color: string }> = {
  amber: {
    bg: 'var(--accent-soft)',
    border: 'var(--accent-border)',
    color: 'var(--accent)',
  },
  emerald: {
    bg: 'var(--emerald-soft)',
    border: 'var(--emerald-border)',
    color: 'var(--emerald)',
  },
  neutral: {
    bg: 'var(--bg-subtle)',
    border: 'var(--border-strong)',
    color: 'var(--ink-secondary)',
  },
};

export function IconFrame({
  tone = 'neutral',
  size = 'md',
  children,
  className = '',
}: {
  tone?: IconTone;
  size?: 'sm' | 'md' | 'lg';
  children: ReactNode;
  className?: string;
}) {
  const t = TONE_MAP[tone];
  const dims =
    size === 'sm'
      ? 'w-8 h-8 rounded-lg'
      : size === 'lg'
        ? 'w-11 h-11 rounded-xl'
        : 'w-9 h-9 rounded-lg';

  return (
    <div
      className={`shrink-0 inline-flex items-center justify-center ${dims} ${className}`}
      style={{
        backgroundColor: t.bg,
        border: `1px solid ${t.border}`,
        color: t.color,
      }}
    >
      {children}
    </div>
  );
}

export function ProjectEmblem({ id, className = 'w-5 h-5' }: { id: string; className?: string }) {
  switch (id) {
    case 'arther-control':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M12 2.5L20 7v10l-8 4.5L4 17V7l8-4.5Z" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M12 7.2l-3.4 5h2.9l-.6 4.6 3.5-5.2h-2.9l.5-4.4Z" fill="currentColor" />
        </svg>
      );
    case 'adobe-ps-round4':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="8.5" fill="currentColor" fillOpacity="0.12" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="12" cy="12" r="4.5" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 2" />
          <path d="M12 3.5v3M20.5 12h-3M12 20.5v-3M3.5 12h3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="12" cy="12" r="1.8" fill="currentColor" />
        </svg>
      );
    case 'secure-vault':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M12 2.5L4.5 5.6v5.7c0 4.6 3.2 8.7 7.5 10.2 4.3-1.5 7.5-5.6 7.5-10.2V5.6L12 2.5Z" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <circle cx="12" cy="11" r="2.2" fill="currentColor" />
          <path d="M12 13.2v3.3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'campus-fix':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3.5" y="4.5" width="17" height="15" rx="3.5" fill="currentColor" fillOpacity="0.12" stroke="currentColor" strokeWidth="1.6" />
          <path d="M6.5 12h2.8l1.8-4 2.4 8 1.8-4H17.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'neuroscan-ai-security':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M4 8V5.5A1.5 1.5 0 0 1 5.5 4H8M16 4h2.5A1.5 1.5 0 0 1 20 5.5V8M20 16v2.5a1.5 1.5 0 0 1-1.5 1.5H16M8 20H5.5A1.5 1.5 0 0 1 4 18.5V16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <rect x="7.5" y="7.5" width="9" height="9" rx="2.2" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="10.5" cy="11" r="1" fill="currentColor" />
          <circle cx="13.8" cy="13.2" r="1.2" fill="currentColor" />
        </svg>
      );
    case 'deep-past-challenge':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3.5" y="4" width="17" height="16" rx="2.5" fill="currentColor" fillOpacity="0.12" stroke="currentColor" strokeWidth="1.6" />
          <path d="M7.5 8.5h9M7.5 12h6M7.5 15.5h8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
          <path d="M16 11.2l1.8 1.5-1.8 1.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'asset-flow':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3Z" fill="currentColor" fillOpacity="0.12" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M4 7.5L12 12l8-4.5M12 12v9" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M3 10.5c2.2 0 2.2-2.2 4.5-2.2s2.2 2.2 4.5 2.2 2.2-2.2 4.5-2.2 2.2 2.2 4.5 2.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M3 15c2.2 0 2.2-2.2 4.5-2.2s2.2 2.2 4.5 2.2 2.2-2.2 4.5-2.2 2.2 2.2 4.5 2.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" opacity="0.65" />
          <path d="M3 19.5c2.2 0 2.2-2.2 4.5-2.2s2.2 2.2 4.5 2.2 2.2-2.2 4.5-2.2 2.2 2.2 4.5 2.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" opacity="0.35" />
          <circle cx="12" cy="5" r="2" fill="currentColor" />
        </svg>
      );
  }
}

export function BrandMark({ className = 'w-8 h-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <rect x="0.75" y="0.75" width="34.5" height="34.5" rx="9" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <path d="M10 25L16.2 10.5H19.8L26 25H22.6L21.2 21.4H14.8L13.4 25H10ZM15.9 18.6H20.1L18 13.2L15.9 18.6Z" fill="var(--ink)" />
      <circle cx="27.2" cy="9.2" r="2.4" fill="var(--accent)" />
    </svg>
  );
}

export function SealIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 2.5l2.3 1.7 2.9-.1 1 2.7 2.4 1.6-.8 2.8.8 2.8-2.4 1.6-1 2.7-2.9-.1L12 21.5l-2.3-1.7-2.9.1-1-2.7-2.4-1.6.8-2.8-.8-2.8 2.4-1.6 1-2.7 2.9.1L12 2.5Z"
        fill="currentColor"
        fillOpacity="0.14"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M8.8 12.2l2.1 2.1 4.4-4.4" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
