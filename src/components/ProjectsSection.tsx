import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ChevronDown, ChevronUp, FolderGit2 } from 'lucide-react';
import {
  ARCHIVE_REPOS,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolioData';
import { IconFrame } from './PremiumIcons';
import { ProjectCard } from './ProjectCard';

const CATEGORIES: ProjectCategory[] = [
  'All',
  'Full-Stack',
  'AI & ML',
  'Security',
  'Automation & CI/CD',
];

export function ProjectsSection({ onOpenProject }: { onOpenProject: (project: ProjectItem) => void }) {
  const [active, setActive] = useState<ProjectCategory>('All');
  const [showArchive, setShowArchive] = useState(false);

  const filtered =
    active === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.categories.includes(active));

  return (
    <section id="projects" className="py-14 sm:py-22">
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-8 sm:mb-10">
          <div className="space-y-2 max-w-2xl">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em]" style={{ color: 'var(--accent)' }}>
              Projects
            </p>
            <h2 className="font-display font-bold text-[1.75rem] sm:text-4xl leading-tight" style={{ color: 'var(--ink)' }}>
              Selected Work
            </h2>
            <p className="text-sm sm:text-base" style={{ color: 'var(--ink-secondary)' }}>
              Projects spanning full-stack apps, APIs, AI/ML, security, and automation — click any card for situation, task, action, and result details.
            </p>
          </div>

          {/* Horizontal swipe-friendly tabs on mini iPhones, single crisp row on desktop */}
          <div
            role="tablist"
            aria-label="Filter projects by domain"
            className="flex flex-nowrap overflow-x-auto no-scrollbar scroll-momentum max-w-full shrink-0 gap-1 p-1 rounded-xl self-start lg:self-end"
            style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border)' }}
          >
            {CATEGORIES.map((cat) => {
              const isSelected = active === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActive(cat)}
                  className="relative px-3.5 min-h-[38px] rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                  style={{ color: isSelected ? 'var(--accent-ink)' : 'var(--ink-secondary)' }}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="activeProjectFilter"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-lg"
                      style={{ backgroundColor: 'var(--accent)' }}
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {filtered.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={idx}
              wide={active === 'All' && idx === 0}
              onOpen={onOpenProject}
            />
          ))}
        </div>

        {/* Additional Repositories */}
        <div className="mt-8 sm:mt-10 surface-card rounded-2xl overflow-hidden">
          <button
            type="button"
            onClick={() => setShowArchive((prev) => !prev)}
            className="w-full px-4 sm:px-6 py-4 flex items-center justify-between gap-3 text-left cursor-pointer hover:bg-[var(--surface-hover)] transition-colors min-h-[60px]"
          >
            <div className="flex items-center gap-3 min-w-0">
              <IconFrame tone="amber" size="sm">
                <FolderGit2 className="w-4 h-4" />
              </IconFrame>
              <div className="min-w-0">
                <div className="font-display font-semibold text-sm sm:text-base truncate" style={{ color: 'var(--ink)' }}>
                  More GitHub Repositories ({ARCHIVE_REPOS.length} of 46)
                </div>
                <div className="text-[11px] truncate mt-0.5" style={{ color: 'var(--ink-muted)' }}>
                  JobSlash · TradeGOD-Algo · MiniCRM · TrustScan · ParticleScatter
                </div>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-medium shrink-0" style={{ color: 'var(--accent)' }}>
              <span className="hidden xs:inline sm:inline">{showArchive ? 'Hide' : 'Show'}</span>
              {showArchive ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </span>
          </button>

          {showArchive && (
            <div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px hairline-t"
              style={{ backgroundColor: 'var(--border)' }}
            >
              {ARCHIVE_REPOS.map((repo) => (
                <a
                  key={repo.name}
                  href={repo.url}
                  target="_blank"
                  rel="noreferrer"
                  className="p-4 flex flex-col justify-between transition-colors hover:bg-[var(--surface-hover)] min-h-[96px]"
                  style={{ backgroundColor: 'var(--surface)' }}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-tech text-xs font-semibold truncate" style={{ color: 'var(--ink)' }}>
                        {repo.name}
                      </span>
                      <ArrowUpRight className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--ink-muted)' }} />
                    </div>
                    <p className="text-xs mt-1.5 leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                      {repo.description}
                    </p>
                  </div>
                  <div className="flex items-center justify-between mt-3 font-mono-tech text-[10px]" style={{ color: 'var(--ink-muted)' }}>
                    <span>{repo.language}</span>
                    <span>{repo.updated}</span>
                  </div>
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
