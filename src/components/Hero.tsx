import { motion } from 'framer-motion';
import { ArrowDownRight, Check, Copy, FileText, MapPin } from 'lucide-react';
import { HERO_METRICS, PROFILE } from '../data/portfolioData';
import { CodeChefIcon, CodolioIcon, GitHubIcon, LeetCodeIcon, LinkedInIcon } from './Icons';
import { SystemTopology } from './SystemTopology';

interface HeroProps {
  copiedEmail: boolean;
  onCopyEmail: () => void;
  onOpenResume: () => void;
  onSelectProject: (projectId: string) => void;
}

const SOCIALS = [
  { label: 'GitHub', href: PROFILE.links.github, Icon: GitHubIcon },
  { label: 'LinkedIn', href: PROFILE.links.linkedin, Icon: LinkedInIcon },
  { label: 'Codolio', href: PROFILE.links.codolio, Icon: CodolioIcon },
  { label: 'LeetCode', href: PROFILE.links.leetcode, Icon: LeetCodeIcon },
  { label: 'CodeChef', href: PROFILE.links.codechef, Icon: CodeChefIcon },
];

export function Hero({ copiedEmail, onCopyEmail, onOpenResume, onSelectProject }: HeroProps) {
  return (
    <section id="top" className="relative pt-24 sm:pt-28 pb-10 sm:pb-14 lg:pb-16 overflow-x-clip">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[780px] max-w-[140vw] h-[460px] rounded-full blur-3xl opacity-25"
        style={{
          background: 'radial-gradient(ellipse at center, var(--accent-soft) 0%, transparent 68%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-5 sm:space-y-6 min-w-0"
          >
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-medium"
                style={{
                  backgroundColor: 'var(--emerald-soft)',
                  border: '1px solid var(--emerald-border)',
                  color: 'var(--emerald)',
                }}
              >
                {PROFILE.availability}
              </span>
              <span
                className="inline-flex items-center gap-1.5 text-xs"
                style={{ color: 'var(--ink-muted)' }}
              >
                <MapPin className="w-3.5 h-3.5 shrink-0" />
                <span>{PROFILE.location}</span>
              </span>
            </div>

            <div className="space-y-2.5 sm:space-y-3">
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em]" style={{ color: 'var(--accent)' }}>
                {PROFILE.name} · NIT Agartala
              </p>
              <h1
                className="font-display font-bold leading-[1.08] text-[2rem] sm:text-5xl lg:text-[3.5rem]"
                style={{ color: 'var(--ink)' }}
              >
                Backend systems, application security, and guarded AI agents.
              </h1>
            </div>

            <p className="text-[15px] sm:text-[1.0625rem] leading-relaxed max-w-2xl" style={{ color: 'var(--ink-secondary)' }}>
              {PROFILE.bio}
            </p>

            {/* Primary CTA Row — thumb-friendly 44px+ on mini iPhones */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2.5 sm:gap-3 pt-1">
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 px-5 min-h-[44px] rounded-xl text-sm font-semibold transition-transform hover:-translate-y-0.5 w-full sm:w-auto"
                style={{
                  backgroundColor: 'var(--accent)',
                  color: 'var(--accent-ink)',
                }}
              >
                <span>View Projects</span>
                <ArrowDownRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={onCopyEmail}
                className="inline-flex items-center justify-center gap-2 px-4 min-h-[44px] rounded-xl text-sm font-medium transition-colors cursor-pointer hover:bg-[var(--surface-hover)] w-full sm:w-auto max-w-full min-w-0"
                style={{
                  backgroundColor: 'var(--surface)',
                  border: '1px solid var(--border-strong)',
                  color: 'var(--ink)',
                }}
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-4 h-4 shrink-0" style={{ color: 'var(--emerald)' }} />
                    <span>Email Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 shrink-0" style={{ color: 'var(--ink-muted)' }} />
                    <span className="truncate font-mono-tech text-[12.5px] sm:text-[13px]">{PROFILE.email}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center justify-center gap-2 px-4 min-h-[44px] rounded-xl text-sm font-medium transition-colors cursor-pointer hover:bg-[var(--surface-hover)] w-full sm:w-auto"
                style={{
                  backgroundColor: 'transparent',
                  border: '1px solid var(--border-strong)',
                  color: 'var(--ink-secondary)',
                }}
              >
                <FileText className="w-4 h-4 shrink-0" />
                <span>View Resume</span>
              </button>
            </div>

            {/* Verified Profiles Strip */}
            <div className="pt-1 flex flex-wrap items-center gap-2">
              {SOCIALS.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 min-h-[36px] rounded-lg text-xs font-medium transition-colors hover:border-[var(--accent-border)] hover:text-[var(--ink)]"
                  style={{
                    backgroundColor: 'var(--surface)',
                    border: '1px solid var(--border)',
                    color: 'var(--ink-secondary)',
                  }}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span>{label}</span>
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right Interactive Topology Column */}
          <div className="lg:col-span-5 min-w-0">
            <SystemTopology onSelectProject={onSelectProject} />
          </div>
        </div>

        {/* Even 1px Hairline Metrics Grid across all breakpoints (including 320px iPhone!) */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.16 }}
          className="mt-10 sm:mt-14 rounded-2xl overflow-hidden grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-px"
          style={{ backgroundColor: 'var(--border)', border: '1px solid var(--border)' }}
        >
          {HERO_METRICS.map((m, idx) => (
            <div
              key={m.label}
              className={`p-4 sm:p-5 min-w-0 ${idx === 4 ? 'col-span-2 sm:col-span-1' : ''}`}
              style={{ backgroundColor: 'var(--surface)' }}
            >
              <div className="font-display font-bold text-2xl sm:text-3xl tracking-tight font-mono-tech" style={{ color: 'var(--ink)' }}>
                {m.value}
              </div>
              <div className="text-xs font-semibold mt-1" style={{ color: 'var(--accent)' }}>
                {m.label}
              </div>
              <div className="text-[11px] mt-0.5 leading-snug" style={{ color: 'var(--ink-muted)' }}>
                {m.detail}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
