import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Compass,
  GitMerge,
  GitPullRequestClosed,
  Hammer,
  Target,
  Trophy,
  Wrench,
} from 'lucide-react';
import { EXPERIENCE_STAR, OPEN_SOURCE_ITEMS } from '../data/portfolioData';
import { IconFrame, type IconTone } from './PremiumIcons';

const STAR_ITEMS: {
  key: keyof typeof EXPERIENCE_STAR.star;
  letter: string;
  title: string;
  tone: IconTone;
  Icon: typeof Compass;
}[] = [
  { key: 'situation', letter: 'S', title: 'Situation', tone: 'neutral', Icon: Compass },
  { key: 'task', letter: 'T', title: 'Task', tone: 'amber', Icon: Target },
  { key: 'action', letter: 'A', title: 'Action', tone: 'neutral', Icon: Hammer },
  { key: 'result', letter: 'R', title: 'Result', tone: 'emerald', Icon: Trophy },
];

export function OpenSourceSection() {
  return (
    <section id="experience" className="py-14 sm:py-22 hairline-t" style={{ backgroundColor: 'var(--bg-subtle)' }}>
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 space-y-8">
        <div className="space-y-2 max-w-2xl">
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em]" style={{ color: 'var(--accent)' }}>
            Experience
          </p>
          <h2 className="font-display font-bold text-[1.75rem] sm:text-4xl leading-tight" style={{ color: 'var(--ink)' }}>
            Open Source Contributions
          </h2>
          <p className="text-sm sm:text-base" style={{ color: 'var(--ink-secondary)' }}>
            CI/CD automation, UI bug fixes, dependency stability, and upstream pull requests.
          </p>
        </div>

        {/* Highlighted Experience Card using STAR Method */}
        <motion.article
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4 }}
          className="surface-card rounded-2xl p-5 sm:p-7 space-y-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 hairline-b">
            <div className="flex items-start gap-3.5 min-w-0">
              <IconFrame tone="emerald" size="lg">
                <GitMerge className="w-6 h-6" />
              </IconFrame>
              <div className="min-w-0">
                <h3 className="font-display font-bold text-xl sm:text-2xl" style={{ color: 'var(--ink)' }}>
                  {EXPERIENCE_STAR.role}
                </h3>
                <p className="text-sm mt-0.5 font-medium" style={{ color: 'var(--accent)' }}>
                  {EXPERIENCE_STAR.orgs}
                </p>
              </div>
            </div>

            <div className="flex sm:flex-col sm:items-end gap-2 sm:gap-1 font-mono-tech text-xs shrink-0">
              <span style={{ color: 'var(--ink)' }}>{EXPERIENCE_STAR.period}</span>
              <span
                className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold"
                style={{
                  backgroundColor: 'var(--emerald-soft)',
                  border: '1px solid var(--emerald-border)',
                  color: 'var(--emerald)',
                }}
              >
                {EXPERIENCE_STAR.mode}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {STAR_ITEMS.map(({ key, letter, title, tone, Icon }) => (
              <div
                key={key}
                className="rounded-xl p-4 flex items-start gap-3"
                style={{
                  backgroundColor: 'var(--bg-subtle)',
                  border: `1px solid ${key === 'result' ? 'var(--emerald-border)' : 'var(--border)'}`,
                }}
              >
                <IconFrame tone={tone} size="sm">
                  <Icon className="w-4 h-4" />
                </IconFrame>
                <div className="min-w-0 space-y-1">
                  <div className="flex items-center gap-1.5">
                    <span className="font-mono-tech text-[10px] font-bold" style={{ color: 'var(--ink-muted)' }}>
                      {letter}
                    </span>
                    <span className="font-display font-bold text-xs uppercase tracking-wider" style={{ color: 'var(--ink)' }}>
                      {title}
                    </span>
                  </div>
                  <p className="text-[13px] leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                    {EXPERIENCE_STAR.star[key]}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.article>

        {/* Individual Pull Requests Ledger */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {OPEN_SOURCE_ITEMS.map((item, idx) => {
            const isMerged = item.status === 'MERGED';
            const isExp = item.status === 'EXPERIENCE';
            const tone: IconTone = isMerged ? 'emerald' : isExp ? 'amber' : 'neutral';
            const badgeColor = isMerged ? 'var(--emerald)' : isExp ? 'var(--accent)' : 'var(--ink-muted)';
            const badgeBg = isMerged ? 'var(--emerald-soft)' : isExp ? 'var(--accent-soft)' : 'var(--bg-subtle)';
            const badgeBorder = isMerged ? 'var(--emerald-border)' : isExp ? 'var(--accent-border)' : 'var(--border-strong)';

            return (
              <motion.article
                key={`${item.repo}-${item.number}`}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                className="surface-card rounded-2xl p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <IconFrame tone={tone} size="sm">
                        {isMerged ? (
                          <GitMerge className="w-4 h-4" />
                        ) : isExp ? (
                          <Wrench className="w-4 h-4" />
                        ) : (
                          <GitPullRequestClosed className="w-4 h-4" />
                        )}
                      </IconFrame>
                      <div className="min-w-0">
                        <div className="font-mono-tech text-xs font-semibold truncate" style={{ color: 'var(--ink)' }}>
                          {item.repo}
                        </div>
                        <div className="font-mono-tech text-[10px]" style={{ color: 'var(--ink-muted)' }}>
                          {item.number} · {item.date}
                        </div>
                      </div>
                    </div>

                    <span
                      className="px-2 py-0.5 rounded-full font-mono-tech text-[9.5px] font-semibold shrink-0"
                      style={{
                        backgroundColor: badgeBg,
                        border: `1px solid ${badgeBorder}`,
                        color: badgeColor,
                      }}
                    >
                      {item.status}
                    </span>
                  </div>

                  <h4 className="font-display font-bold text-base leading-snug" style={{ color: 'var(--ink)' }}>
                    {item.title}
                  </h4>

                  <p className="text-[13px] leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                    {item.summary}
                  </p>
                </div>

                <div className="pt-3 hairline-t flex items-center justify-between gap-3">
                  <span className="font-mono-tech text-[10.5px] font-medium truncate" style={{ color: isMerged ? 'var(--emerald)' : 'var(--ink-muted)' }}>
                    {item.impact || item.tags[0]}
                  </span>
                  {item.url && (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 px-3 min-h-[34px] rounded-lg text-xs font-medium shrink-0 transition-colors hover:bg-[var(--surface-hover)]"
                      style={{
                        backgroundColor: 'var(--bg-subtle)',
                        border: '1px solid var(--border-strong)',
                        color: 'var(--ink)',
                      }}
                    >
                      <span>{isExp ? 'View Fork' : 'View PR'}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
