import { useState } from 'react';
import { ArrowUpRight, Award, Flame, Globe2, Star } from 'lucide-react';
import { BADGES, CODOLIO_STATS, DSA_TOPICS, PROFILE } from '../data/portfolioData';
import { CodeChefIcon, CodolioIcon, LeetCodeIcon } from './Icons';
import { IconFrame } from './PremiumIcons';

export function CodolioSection() {
  const [showAllTopics, setShowAllTopics] = useState(false);
  const lc = CODOLIO_STATS.leetcode;
  const cc = CODOLIO_STATS.codechef;
  const gh = CODOLIO_STATS.githubDev;

  const displayedTopics = showAllTopics ? DSA_TOPICS : DSA_TOPICS.slice(0, 12);
  const maxTopic = DSA_TOPICS[0].count;

  const r = 46;
  const circ = 2 * Math.PI * r;
  const easyLen = (lc.easy / lc.solved) * circ;
  const medLen = (lc.medium / lc.solved) * circ;
  const hardLen = (lc.hard / lc.solved) * circ;

  return (
    <section id="codolio" className="py-14 sm:py-22 hairline-t">
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-10">
          <div className="space-y-2 max-w-2xl">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em]" style={{ color: 'var(--accent)' }}>
              Competitive Programming
            </p>
            <h2 className="font-display font-bold text-[1.75rem] sm:text-4xl leading-tight" style={{ color: 'var(--ink)' }}>
              Problem Solving &amp; Codolio
            </h2>
            <p className="text-sm sm:text-base" style={{ color: 'var(--ink-secondary)' }}>
              {CODOLIO_STATS.totalSolved} problems solved across LeetCode and CodeChef over {CODOLIO_STATS.activeDays} active days.
            </p>
          </div>
          <a
            href={PROFILE.links.codolio}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 px-4 min-h-[42px] rounded-xl text-xs font-semibold self-start transition-colors hover:bg-[var(--surface-hover)]"
            style={{ backgroundColor: 'var(--surface)', border: '1px solid var(--border-strong)', color: 'var(--ink)' }}
          >
            <CodolioIcon className="w-4 h-4" />
            <span>View Codolio Profile</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Top Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 mb-4 sm:mb-5">
          {/* LeetCode */}
          <div className="surface-card rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <IconFrame tone="amber" size="sm">
                  <LeetCodeIcon className="w-4 h-4" />
                </IconFrame>
                <span className="font-display font-bold text-base" style={{ color: 'var(--ink)' }}>
                  LeetCode
                </span>
              </div>
              <a
                href={lc.url}
                target="_blank"
                rel="noreferrer"
                className="font-mono-tech text-[11px] inline-flex items-center gap-1 hover:underline"
                style={{ color: 'var(--ink-muted)' }}
              >
                @{lc.handle}
                <ArrowUpRight className="w-3 h-3" />
              </a>
            </div>

            <div className="flex items-center gap-4 sm:gap-5">
              <div className="relative w-24 h-24 sm:w-28 sm:h-28 shrink-0">
                <svg viewBox="0 0 112 112" className="w-full h-full -rotate-90" aria-label="LeetCode difficulty distribution">
                  <circle cx="56" cy="56" r={r} fill="none" stroke="var(--bg-subtle)" strokeWidth="9" />
                  <circle cx="56" cy="56" r={r} fill="none" stroke="var(--emerald)" strokeWidth="9" strokeDasharray={`${easyLen} ${circ - easyLen}`} strokeDashoffset={0} />
                  <circle cx="56" cy="56" r={r} fill="none" stroke="var(--accent)" strokeWidth="9" strokeDasharray={`${medLen} ${circ - medLen}`} strokeDashoffset={-easyLen} />
                  <circle cx="56" cy="56" r={r} fill="none" stroke="var(--danger)" strokeWidth="9" strokeDasharray={`${hardLen} ${circ - hardLen}`} strokeDashoffset={-(easyLen + medLen)} />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="font-mono-tech font-bold text-xl sm:text-2xl leading-none" style={{ color: 'var(--ink)' }}>
                    {lc.solved}
                  </span>
                  <span className="text-[9px] uppercase mt-1" style={{ color: 'var(--ink-muted)' }}>
                    Solved
                  </span>
                </div>
              </div>

              <div className="space-y-2 flex-1 font-mono-tech text-xs min-w-0">
                <div className="flex justify-between">
                  <span style={{ color: 'var(--emerald)' }}>Easy</span>
                  <span className="font-semibold" style={{ color: 'var(--ink)' }}>{lc.easy}</span>
                </div>
                <div className="flex justify-between">
                  <span style={{ color: 'var(--accent)' }}>Medium</span>
                  <span className="font-semibold" style={{ color: 'var(--ink)' }}>{lc.medium}</span>
                </div>
                <div className="flex justify-between">
                  <span style={{ color: 'var(--danger)' }}>Hard</span>
                  <span className="font-semibold" style={{ color: 'var(--ink)' }}>{lc.hard}</span>
                </div>
                <div className="pt-2 hairline-t flex justify-between text-[11px] gap-1">
                  <span style={{ color: 'var(--ink-muted)' }}>Rating</span>
                  <span className="truncate" style={{ color: 'var(--ink)' }}>
                    {lc.rating} <span style={{ color: 'var(--ink-muted)' }}>({lc.maxRating})</span>
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-3 hairline-t font-mono-tech text-[10.5px]" style={{ color: 'var(--ink-muted)' }}>
              <span className="inline-flex items-center gap-1">
                <Flame className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} />
                {lc.maxStreak}d Max Streak
              </span>
              <span>{lc.activeDays} Days</span>
            </div>
          </div>

          {/* CodeChef */}
          <div className="surface-card rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <IconFrame tone="neutral" size="sm">
                  <CodeChefIcon className="w-4 h-4" />
                </IconFrame>
                <span className="font-display font-bold text-base" style={{ color: 'var(--ink)' }}>
                  CodeChef
                </span>
              </div>
              <a
                href={cc.url}
                target="_blank"
                rel="noreferrer"
                className="font-mono-tech text-[11px] inline-flex items-center gap-1 hover:underline"
                style={{ color: 'var(--ink-muted)' }}
              >
                @{cc.handle}
                <ArrowUpRight className="w-3 h-3" />
              </a>
            </div>

            <div className="space-y-4">
              <div className="flex items-end justify-between gap-2">
                <div>
                  <div className="text-[10px] uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
                    Peak Rating
                  </div>
                  <div className="font-mono-tech font-bold text-3xl sm:text-4xl leading-none mt-1" style={{ color: 'var(--ink)' }}>
                    {cc.rating}
                  </div>
                </div>
                <div
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full shrink-0"
                  style={{
                    backgroundColor: 'var(--accent-soft)',
                    border: '1px solid var(--accent-border)',
                  }}
                >
                  {[0, 1, 2].map((i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" style={{ color: 'var(--accent)' }} />
                  ))}
                  <span className="font-mono-tech text-[10px] font-bold ml-1" style={{ color: 'var(--accent)' }}>
                    3★
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div className="rounded-xl p-3" style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border)' }}>
                  <div className="text-[10px]" style={{ color: 'var(--ink-muted)' }}>Solved</div>
                  <div className="font-mono-tech text-lg font-bold mt-0.5" style={{ color: 'var(--ink)' }}>{cc.solved}</div>
                </div>
                <div className="rounded-xl p-3" style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border)' }}>
                  <div className="text-[10px]" style={{ color: 'var(--ink-muted)' }}>Contests</div>
                  <div className="font-mono-tech text-lg font-bold mt-0.5" style={{ color: 'var(--ink)' }}>{cc.contests}</div>
                </div>
              </div>
            </div>

            <div className="pt-3 hairline-t font-mono-tech text-[10.5px]" style={{ color: 'var(--ink-muted)' }}>
              {cc.latestContest}
            </div>
          </div>

          {/* Global Ranks & Language Breakdown */}
          <div className="surface-card rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-5 md:col-span-2 lg:col-span-1">
            <div>
              <div className="flex items-center gap-2.5 mb-3">
                <IconFrame tone="neutral" size="sm">
                  <Globe2 className="w-4 h-4" />
                </IconFrame>
                <span className="font-display font-bold text-base" style={{ color: 'var(--ink)' }}>
                  Global Ranks
                </span>
              </div>
              <div className="space-y-2">
                {CODOLIO_STATS.globalRanks.map((rank) => (
                  <div
                    key={rank.label}
                    className="flex items-center justify-between px-3 py-2 rounded-xl font-mono-tech text-xs gap-2"
                    style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border)' }}
                  >
                    <span className="truncate" style={{ color: 'var(--ink-secondary)' }}>{rank.label}</span>
                    <span className="font-bold shrink-0" style={{ color: 'var(--accent)' }}>{rank.value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-2.5 pt-3 hairline-t">
              <div className="flex justify-between font-mono-tech text-[10px] gap-2">
                <span className="uppercase tracking-wider truncate" style={{ color: 'var(--ink-muted)' }}>
                  GitHub Languages ({gh.commits} commits)
                </span>
                <span className="shrink-0" style={{ color: 'var(--ink-secondary)' }}>{gh.repos} repos</span>
              </div>
              <div className="h-2.5 rounded-full overflow-hidden flex gap-px" style={{ backgroundColor: 'var(--bg-subtle)' }}>
                {gh.languages.map((lang) => (
                  <div
                    key={lang.name}
                    title={`${lang.name}: ${lang.pct}%`}
                    style={{ width: `${lang.pct}%`, backgroundColor: lang.color }}
                  />
                ))}
              </div>
              <div className="flex flex-wrap gap-x-3 gap-y-1 font-mono-tech text-[10px]" style={{ color: 'var(--ink-secondary)' }}>
                {gh.languages.slice(0, 5).map((lang) => (
                  <span key={lang.name} className="inline-flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: lang.color }} />
                    {lang.name} {lang.pct}%
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* DSA Topics + Badges */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5">
          <div className="lg:col-span-8 surface-card rounded-2xl p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
              <div>
                <h3 className="font-display font-bold text-lg" style={{ color: 'var(--ink)' }}>
                  DSA Topic Breakdown
                </h3>
                <p className="text-xs" style={{ color: 'var(--ink-muted)' }}>
                  {displayedTopics.length} of {DSA_TOPICS.length} tracked topics
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowAllTopics((prev) => !prev)}
                className="px-3.5 min-h-[38px] rounded-xl text-xs font-medium cursor-pointer hover:bg-[var(--surface-hover)]"
                style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-strong)', color: 'var(--ink)' }}
              >
                {showAllTopics ? 'Show Top 12' : `View All ${DSA_TOPICS.length}`}
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
              {displayedTopics.map((topic) => (
                <div key={topic.name} className="space-y-1">
                  <div className="flex justify-between font-mono-tech text-[11px] gap-2">
                    <span className="truncate" style={{ color: 'var(--ink-secondary)' }}>{topic.name}</span>
                    <span className="font-semibold shrink-0" style={{ color: 'var(--ink)' }}>{topic.count}</span>
                  </div>
                  <div className="h-1.5 rounded-full overflow-hidden" style={{ backgroundColor: 'var(--bg-subtle)' }}>
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${Math.max(3, (topic.count / maxTopic) * 100)}%`,
                        backgroundColor: 'var(--accent)',
                        opacity: 0.38 + (topic.count / maxTopic) * 0.62,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4 surface-card rounded-2xl p-5 sm:p-6">
            <div className="flex items-center gap-2.5 mb-4">
              <IconFrame tone="amber" size="sm">
                <Award className="w-4 h-4" />
              </IconFrame>
              <h3 className="font-display font-bold text-lg" style={{ color: 'var(--ink)' }}>
                Badges ({BADGES.length})
              </h3>
            </div>
            <div className="space-y-2 max-h-[360px] overflow-y-auto pr-1 scroll-momentum">
              {BADGES.map((badge) => (
                <div
                  key={`${badge.platform}-${badge.title}`}
                  className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl"
                  style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border)' }}
                >
                  <div className="min-w-0">
                    <div className="text-xs font-medium truncate" style={{ color: 'var(--ink)' }}>
                      {badge.title}
                    </div>
                    <div className="text-[10px]" style={{ color: 'var(--ink-muted)' }}>
                      {badge.platform}
                    </div>
                  </div>
                  <span className="font-mono-tech text-[10px] shrink-0" style={{ color: 'var(--accent)' }}>
                    {badge.meta}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
