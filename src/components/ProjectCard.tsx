import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';
import { GitHubIcon } from './Icons';
import { IconFrame, ProjectEmblem } from './PremiumIcons';

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  wide?: boolean;
  onOpen: (project: ProjectItem) => void;
}

export function ProjectCard({ project, index, wide = false, onOpen }: ProjectCardProps) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.2) }}
      className={`group surface-card rounded-2xl p-5 sm:p-6 flex flex-col justify-between relative overflow-hidden cursor-pointer min-w-0 ${
        wide ? 'lg:col-span-2' : ''
      }`}
      onClick={() => onOpen(project)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpen(project);
        }
      }}
    >
      <span
        aria-hidden="true"
        className="absolute top-0 inset-x-0 h-[2px] scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"
        style={{ backgroundColor: 'var(--accent)' }}
      />

      <div className="space-y-4">
        {/* Premium Emblem + Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3 min-w-0">
            <IconFrame tone={project.tone} size="md" className="transition-transform duration-200 group-hover:scale-105">
              <ProjectEmblem id={project.id} className="w-5 h-5" />
            </IconFrame>
            <div className="min-w-0 space-y-1">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[11px] font-medium" style={{ color: 'var(--ink-muted)' }}>
                  {project.categoryLabel}
                </span>
                {project.statsBadge && (
                  <span
                    className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium"
                    style={{
                      backgroundColor: 'var(--accent-soft)',
                      border: '1px solid var(--accent-border)',
                      color: 'var(--accent)',
                    }}
                  >
                    {project.statsBadge}
                  </span>
                )}
              </div>
              <h3 className="font-display font-bold text-lg sm:text-xl lg:text-2xl leading-tight" style={{ color: 'var(--ink)' }}>
                {project.title}
              </h3>
            </div>
          </div>

          <span className="font-mono-tech text-[10.5px] shrink-0 hidden xs:inline sm:inline mt-0.5" style={{ color: 'var(--ink-muted)' }}>
            {project.date}
          </span>
        </div>

        <p className="text-[13.5px] sm:text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
          {project.tagline}
        </p>

        {/* Mini architecture preview on wide desktop card */}
        {wide && (
          <div
            className="hidden sm:flex rounded-xl p-3 items-center gap-2 justify-between"
            style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border)' }}
          >
            {project.archNodes.map((node, i) => (
              <div key={node.id} className="flex items-center gap-2 min-w-0 flex-1">
                <div
                  className="rounded-lg px-2.5 py-2 min-w-0 flex-1"
                  style={{
                    backgroundColor: 'var(--surface)',
                    border: `1px solid ${node.accent ? 'var(--accent-border)' : 'var(--border)'}`,
                  }}
                >
                  <div
                    className="font-mono-tech text-[10px] font-semibold truncate"
                    style={{ color: node.accent ? 'var(--accent)' : 'var(--ink)' }}
                  >
                    {node.label}
                  </div>
                  <div className="font-mono-tech text-[9px] truncate mt-0.5" style={{ color: 'var(--ink-muted)' }}>
                    {node.sublabel}
                  </div>
                </div>
                {i < project.archNodes.length - 1 && (
                  <span className="font-mono-tech text-xs shrink-0" style={{ color: 'var(--ink-muted)' }}>
                    →
                  </span>
                )}
              </div>
            ))}
          </div>
        )}

        {/* STAR Result highlight */}
        <div
          className="rounded-xl px-3 py-2.5 flex items-start gap-2"
          style={{
            backgroundColor: 'var(--emerald-soft)',
            border: '1px solid var(--emerald-border)',
          }}
        >
          <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5" style={{ color: 'var(--emerald)' }} />
          <p className="text-[12px] leading-snug" style={{ color: 'var(--ink-secondary)' }}>
            <strong style={{ color: 'var(--emerald)' }}>Result: </strong>
            {project.star.result}
          </p>
        </div>

        {/* Metrics Row — wraps cleanly on 320px mini phones instead of truncating */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-3 gap-y-2 pt-0.5">
          {project.metrics.map((m, mi) => (
            <div key={m.label} className={`min-w-0 ${mi === 2 ? 'col-span-2 sm:col-span-1' : ''}`}>
              <div className="text-[10px] uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
                {m.label}
              </div>
              <div className="font-mono-tech text-[11.5px] sm:text-xs font-semibold mt-0.5" style={{ color: 'var(--ink)' }}>
                {m.value}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="mt-5 pt-4 hairline-t flex items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5 min-w-0">
          {project.stack.slice(0, wide ? 4 : 2).map((tech) => (
            <span
              key={tech}
              className="px-2 py-0.5 rounded-md font-mono-tech text-[10px] truncate max-w-[130px]"
              style={{
                backgroundColor: 'var(--bg-subtle)',
                border: '1px solid var(--border)',
                color: 'var(--ink-secondary)',
              }}
            >
              {tech}
            </span>
          ))}
          {project.stack.length > (wide ? 4 : 2) && (
            <span className="px-1 py-0.5 font-mono-tech text-[10px]" style={{ color: 'var(--ink-muted)' }}>
              +{project.stack.length - (wide ? 4 : 2)}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noreferrer"
            onClick={(e) => e.stopPropagation()}
            aria-label={`View ${project.title} on GitHub`}
            className="w-9 h-9 rounded-lg flex items-center justify-center transition-colors hover:bg-[var(--surface-hover)]"
            style={{
              backgroundColor: 'var(--bg-subtle)',
              border: '1px solid var(--border)',
              color: 'var(--ink-secondary)',
            }}
          >
            <GitHubIcon className="w-4 h-4" />
          </a>
          <span
            className="inline-flex items-center gap-1 text-xs font-semibold whitespace-nowrap transition-transform group-hover:translate-x-0.5"
            style={{ color: 'var(--accent)' }}
          >
            <span>Details</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>
    </motion.article>
  );
}
