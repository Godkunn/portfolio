import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Compass, Hammer, Target, Trophy, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';
import { GitHubIcon } from './Icons';
import { IconFrame, ProjectEmblem, type IconTone } from './PremiumIcons';
import { AdversarialWalkthroughLab, CryptoVaultLab, GuardrailSimulatorLab } from './InteractiveLabs';

interface ProjectDrawerProps {
  project: ProjectItem | null;
  onClose: () => void;
}

const STAR_ROWS: {
  key: keyof ProjectItem['star'];
  letter: string;
  label: string;
  tone: IconTone;
  Icon: typeof Compass;
}[] = [
  { key: 'situation', letter: 'S', label: 'Situation', tone: 'neutral', Icon: Compass },
  { key: 'task', letter: 'T', label: 'Task', tone: 'amber', Icon: Target },
  { key: 'action', letter: 'A', label: 'Action', tone: 'neutral', Icon: Hammer },
  { key: 'result', letter: 'R', label: 'Result', tone: 'emerald', Icon: Trophy },
];

export function ProjectDrawer({ project, onClose }: ProjectDrawerProps) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-labelledby="drawer-title">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/65 backdrop-blur-xs"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 380, damping: 38 }}
            className="relative w-full max-w-2xl h-[100dvh] overflow-y-auto scroll-momentum px-4 sm:px-8 pt-5 sm:pt-7 flex flex-col gap-6"
            style={{
              backgroundColor: 'var(--surface)',
              borderLeft: '1px solid var(--border-strong)',
              boxShadow: 'var(--shadow-lg)',
              paddingBottom: 'calc(1.75rem + env(safe-area-inset-bottom))',
            }}
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-3 pb-5 hairline-b">
              <div className="flex items-start gap-3 min-w-0">
                <IconFrame tone={project.tone} size="lg" className="hidden sm:inline-flex">
                  <ProjectEmblem id={project.id} className="w-6 h-6" />
                </IconFrame>
                <div className="space-y-1 min-w-0">
                  <div className="text-xs font-medium" style={{ color: 'var(--accent)' }}>
                    {project.categoryLabel} · {project.date}
                  </div>
                  <h2 id="drawer-title" className="font-display font-bold text-2xl sm:text-3xl leading-tight" style={{ color: 'var(--ink)' }}>
                    {project.title}
                  </h2>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                    {project.summary}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 cursor-pointer hover:bg-[var(--surface-hover)]"
                style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border)', color: 'var(--ink)' }}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Metrics */}
            <div className="grid grid-cols-3 gap-2 sm:gap-3">
              {project.metrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-xl p-2.5 sm:p-3 min-w-0"
                  style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border)' }}
                >
                  <div className="text-[10px] uppercase tracking-wider truncate" style={{ color: 'var(--ink-muted)' }}>
                    {m.label}
                  </div>
                  <div className="font-mono-tech text-[11px] sm:text-sm font-semibold mt-1 truncate" style={{ color: 'var(--ink)' }}>
                    {m.value}
                  </div>
                </div>
              ))}
            </div>

            {/* STAR Method Breakdown */}
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display font-bold text-base" style={{ color: 'var(--ink)' }}>
                  Case Study
                </h3>
                <span className="font-mono-tech text-[10px] uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
                  S · T · A · R
                </span>
              </div>

              <div className="space-y-2.5">
                {STAR_ROWS.map(({ key, letter, label, tone, Icon }) => (
                  <div
                    key={key}
                    className="rounded-xl p-3.5 sm:p-4 flex items-start gap-3"
                    style={{
                      backgroundColor: 'var(--bg-subtle)',
                      border: `1px solid ${key === 'result' ? 'var(--emerald-border)' : 'var(--border)'}`,
                    }}
                  >
                    <IconFrame tone={tone} size="sm">
                      <Icon className="w-4 h-4" />
                    </IconFrame>
                    <div className="min-w-0 space-y-0.5">
                      <div className="flex items-center gap-1.5">
                        <span className="font-mono-tech text-[10px] font-bold" style={{ color: 'var(--ink-muted)' }}>
                          {letter}
                        </span>
                        <span className="font-display font-semibold text-xs uppercase tracking-wide" style={{ color: 'var(--ink)' }}>
                          {label}
                        </span>
                      </div>
                      <p className="text-[13px] leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                        {project.star[key]}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* System Pipeline */}
            <div className="space-y-2.5">
              <h3 className="font-display font-bold text-base" style={{ color: 'var(--ink)' }}>
                Architecture Flow
              </h3>
              <div
                className="rounded-xl p-3.5 sm:p-4 blueprint-grid"
                style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border)' }}
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {project.archNodes.map((node, i) => (
                    <div
                      key={node.id}
                      className="rounded-lg p-3"
                      style={{
                        backgroundColor: 'var(--surface)',
                        border: `1px solid ${node.accent ? 'var(--accent-border)' : 'var(--border-strong)'}`,
                      }}
                    >
                      <div className="font-mono-tech text-[9px] mb-0.5" style={{ color: 'var(--ink-muted)' }}>
                        Step 0{i + 1}
                      </div>
                      <div
                        className="font-display font-semibold text-xs"
                        style={{ color: node.accent ? 'var(--accent)' : 'var(--ink)' }}
                      >
                        {node.label}
                      </div>
                      <div className="text-[11px] mt-0.5" style={{ color: 'var(--ink-secondary)' }}>
                        {node.sublabel}
                      </div>
                    </div>
                  ))}
                </div>
                <p className="text-xs leading-relaxed mt-3 pt-3 hairline-t" style={{ color: 'var(--ink-secondary)' }}>
                  {project.architectureNote}
                </p>
              </div>
            </div>

            {/* Interactive Labs */}
            {project.interactiveLab === 'crypto' && <CryptoVaultLab />}
            {project.interactiveLab === 'guardrail' && <GuardrailSimulatorLab />}
            {project.interactiveLab === 'adversarial' && <AdversarialWalkthroughLab />}

            {/* Key Implementation Highlights */}
            <div>
              <h3 className="font-display font-bold text-base mb-2.5" style={{ color: 'var(--ink)' }}>
                Key Deliverables
              </h3>
              <ul className="space-y-2">
                {project.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[13.5px] leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--accent)' }} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech Stack */}
            <div className="flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-md font-mono-tech text-[11px]"
                  style={{
                    backgroundColor: 'var(--bg-subtle)',
                    border: '1px solid var(--border)',
                    color: 'var(--ink-secondary)',
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Actions */}
            <div className="mt-auto pt-4 hairline-t flex flex-col sm:flex-row gap-2.5">
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 min-h-[44px] rounded-xl text-sm font-semibold transition-opacity hover:opacity-90"
                style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }}
              >
                <GitHubIcon className="w-4 h-4" />
                <span>View Source on GitHub</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              {project.extraUrl && (
                <a
                  href={project.extraUrl.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 min-h-[44px] rounded-xl text-sm font-medium transition-colors hover:bg-[var(--surface-hover)]"
                  style={{
                    backgroundColor: 'var(--bg-subtle)',
                    border: '1px solid var(--border-strong)',
                    color: 'var(--ink)',
                  }}
                >
                  <span>{project.extraUrl.label}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              )}
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
