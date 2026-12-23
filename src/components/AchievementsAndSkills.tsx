import {
  ArrowUpRight,
  Brain,
  Code2,
  Database,
  GraduationCap,
  Server,
  ShieldCheck,
} from 'lucide-react';
import { CREDENTIALS, PROFILE, SKILL_GROUPS } from '../data/portfolioData';
import { IconFrame, SealIcon } from './PremiumIcons';

const SKILL_ICONS = [Code2, ShieldCheck, Server, Database, Brain];

export function AchievementsAndSkills() {
  return (
    <section id="credentials" className="py-14 sm:py-22 hairline-t" style={{ backgroundColor: 'var(--bg-subtle)' }}>
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 space-y-16 sm:space-y-20">
        {/* Credentials, Competitions & Education */}
        <div>
          <div className="space-y-2 max-w-2xl mb-8 sm:mb-10">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em]" style={{ color: 'var(--accent)' }}>
              Credentials &amp; Education
            </p>
            <h2 className="font-display font-bold text-[1.75rem] sm:text-4xl leading-tight" style={{ color: 'var(--ink)' }}>
              Achievements &amp; Academics
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 mb-4 sm:mb-5">
            {CREDENTIALS.map((item) => (
              <article key={item.title} className="surface-card rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-4">
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3 min-w-0">
                      <IconFrame tone={item.tone} size="md">
                        <SealIcon className="w-5 h-5" />
                      </IconFrame>
                      <div className="min-w-0">
                        <div className="text-[11px] font-medium" style={{ color: 'var(--ink-muted)' }}>
                          {item.issuer} · {item.date}
                        </div>
                        <h3 className="font-display font-bold text-base sm:text-lg leading-snug mt-0.5" style={{ color: 'var(--ink)' }}>
                          {item.title}
                        </h3>
                      </div>
                    </div>
                  </div>

                  <p className="text-[13.5px] leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                    {item.description}
                  </p>
                </div>

                <div className="pt-3 hairline-t flex flex-wrap items-center justify-between gap-2">
                  <span
                    className="px-2.5 py-1 rounded-full font-mono-tech text-[10px] font-semibold"
                    style={{
                      backgroundColor: 'var(--accent-soft)',
                      border: '1px solid var(--accent-border)',
                      color: 'var(--accent)',
                    }}
                  >
                    {item.metric}
                  </span>

                  {item.link && (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold hover:underline"
                      style={{ color: 'var(--ink)' }}
                    >
                      <span>{item.linkLabel || 'Verify'}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>

          {/* Education Card */}
          <div className="surface-card rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3.5 min-w-0">
              <IconFrame tone="amber" size="lg">
                <GraduationCap className="w-6 h-6" />
              </IconFrame>
              <div className="min-w-0">
                <h3 className="font-display font-bold text-lg leading-snug" style={{ color: 'var(--ink)' }}>
                  {PROFILE.institution}
                </h3>
                <p className="text-sm mt-0.5" style={{ color: 'var(--ink-secondary)' }}>
                  {PROFILE.degree} · {PROFILE.period}
                </p>
              </div>
            </div>
            <div className="sm:text-right font-mono-tech shrink-0">
              <div className="text-[10px] uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
                CGPA
              </div>
              <div className="text-2xl font-bold" style={{ color: 'var(--ink)' }}>
                {PROFILE.cgpa}
              </div>
            </div>
          </div>
        </div>

        {/* Technical Stack */}
        <div id="skills">
          <div className="space-y-2 max-w-2xl mb-8 sm:mb-10">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em]" style={{ color: 'var(--accent)' }}>
              Skills
            </p>
            <h2 className="font-display font-bold text-[1.75rem] sm:text-4xl leading-tight" style={{ color: 'var(--ink)' }}>
              Technical Stack
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {SKILL_GROUPS.map((group, idx) => {
              const Icon = SKILL_ICONS[idx % SKILL_ICONS.length];
              return (
                <div key={group.index} className="surface-card rounded-2xl p-5 space-y-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <IconFrame tone={group.tone} size="sm">
                      <Icon className="w-4 h-4" />
                    </IconFrame>
                    <span className="font-mono-tech text-[10px]" style={{ color: 'var(--ink-muted)' }}>
                      {group.index}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-base" style={{ color: 'var(--ink)' }}>
                    {group.title}
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="px-2 py-1 rounded-md font-mono-tech text-[10.5px]"
                        style={{
                          backgroundColor: 'var(--bg-subtle)',
                          border: '1px solid var(--border)',
                          color: 'var(--ink-secondary)',
                        }}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
