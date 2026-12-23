import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Copy,
  ExternalLink,
  FileText,
  FolderGit2,
  Moon,
  Search,
  Sun,
} from 'lucide-react';
import { PROFILE, PROJECTS, type ProjectItem } from '../data/portfolioData';

interface CommandPaletteProps {
  open: boolean;
  theme: 'dark' | 'light';
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
  onToggleTheme: () => void;
  onCopyEmail: () => void;
  onOpenResume: () => void;
}

interface PaletteAction {
  id: string;
  group: string;
  label: string;
  sublabel: string;
  icon: typeof Search;
  run: () => void;
}

export function CommandPalette({
  open,
  theme,
  onClose,
  onSelectProject,
  onToggleTheme,
  onCopyEmail,
  onOpenResume,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [selectedIdx, setSelectedIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const actions = useMemo<PaletteAction[]>(() => {
    const base: PaletteAction[] = [
      {
        id: 'act-resume',
        group: 'Actions',
        label: 'View Resume',
        sublabel: 'Print or save as PDF',
        icon: FileText,
        run: () => {
          onClose();
          onOpenResume();
        },
      },
      {
        id: 'act-email',
        group: 'Actions',
        label: 'Copy Email Address',
        sublabel: PROFILE.email,
        icon: Copy,
        run: () => {
          onCopyEmail();
          onClose();
        },
      },
      {
        id: 'act-theme',
        group: 'Actions',
        label: `Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`,
        sublabel: 'Appearance',
        icon: theme === 'dark' ? Sun : Moon,
        run: () => {
          onToggleTheme();
          onClose();
        },
      },
    ];

    const nav: PaletteAction[] = [
      { label: 'Projects', hash: '#projects' },
      { label: 'Experience & Open Source', hash: '#experience' },
      { label: 'Competitive Programming', hash: '#codolio' },
      { label: 'Credentials & Education', hash: '#credentials' },
      { label: 'Technical Stack', hash: '#skills' },
      { label: 'Contact', hash: '#contact' },
    ].map((n) => ({
      id: `nav-${n.hash}`,
      group: 'Sections',
      label: n.label,
      sublabel: n.hash,
      icon: ArrowRight,
      run: () => {
        onClose();
        document.querySelector(n.hash)?.scrollIntoView({ behavior: 'smooth' });
      },
    }));

    const projs: PaletteAction[] = PROJECTS.map((p) => ({
      id: `proj-${p.id}`,
      group: 'Projects',
      label: p.title,
      sublabel: `${p.categoryLabel} · ${p.date}`,
      icon: FolderGit2,
      run: () => {
        onClose();
        onSelectProject(p);
      },
    }));

    const ext: PaletteAction[] = [
      { label: 'GitHub (@Godkunn)', url: PROFILE.links.github },
      { label: 'LinkedIn', url: PROFILE.links.linkedin },
      { label: 'Codolio (@GODKUN)', url: PROFILE.links.codolio },
      { label: 'LeetCode (@AyushKunn)', url: PROFILE.links.leetcode },
      { label: 'CodeChef (@godkun)', url: PROFILE.links.codechef },
    ].map((e) => ({
      id: `ext-${e.url}`,
      group: 'Profiles',
      label: e.label,
      sublabel: e.url.replace('https://', ''),
      icon: ExternalLink,
      run: () => {
        window.open(e.url, '_blank', 'noopener,noreferrer');
        onClose();
      },
    }));

    return [...base, ...projs, ...nav, ...ext];
  }, [theme, onClose, onOpenResume, onCopyEmail, onToggleTheme, onSelectProject]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.sublabel.toLowerCase().includes(q) ||
        a.group.toLowerCase().includes(q),
    );
  }, [actions, query]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setSelectedIdx(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  useEffect(() => {
    setSelectedIdx(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIdx((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIdx((prev) => (filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0));
      } else if (e.key === 'Enter' && filtered[selectedIdx]) {
        e.preventDefault();
        filtered[selectedIdx].run();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, filtered, selectedIdx, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-[10dvh] px-3 sm:px-4" role="dialog" aria-modal="true" aria-label="Quick search">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/65 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className="relative w-full max-w-xl rounded-2xl overflow-hidden"
            style={{
              backgroundColor: 'var(--surface)',
              border: '1px solid var(--border-strong)',
              boxShadow: 'var(--shadow-lg)',
            }}
          >
            <div className="flex items-center gap-3 px-4 py-3.5 hairline-b">
              <Search className="w-4 h-4 shrink-0" style={{ color: 'var(--ink-muted)' }} />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search projects, sections, or actions..."
                className="flex-1 bg-transparent text-sm focus:outline-none min-w-0"
                style={{ color: 'var(--ink)' }}
              />
              <button
                type="button"
                onClick={onClose}
                className="px-2 py-1 rounded-md font-mono-tech text-[10px] cursor-pointer shrink-0"
                style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border)', color: 'var(--ink-muted)' }}
              >
                ESC
              </button>
            </div>

            <div className="max-h-[58dvh] overflow-y-auto scroll-momentum p-2 space-y-0.5">
              {filtered.length === 0 ? (
                <div className="py-10 text-center text-sm" style={{ color: 'var(--ink-muted)' }}>
                  No results for &ldquo;{query}&rdquo;.
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const Icon = item.icon;
                  const active = idx === selectedIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setSelectedIdx(idx)}
                      onClick={item.run}
                      className="w-full px-3 min-h-[46px] py-2 rounded-xl flex items-center justify-between gap-3 text-left transition-colors cursor-pointer"
                      style={{
                        backgroundColor: active ? 'var(--accent-soft)' : 'transparent',
                        color: active ? 'var(--accent)' : 'var(--ink)',
                      }}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <Icon className="w-4 h-4 shrink-0" style={{ color: active ? 'var(--accent)' : 'var(--ink-muted)' }} />
                        <div className="min-w-0">
                          <div className="text-sm font-medium truncate" style={{ color: 'var(--ink)' }}>
                            {item.label}
                          </div>
                          <div className="text-[11px] truncate" style={{ color: 'var(--ink-muted)' }}>
                            {item.sublabel}
                          </div>
                        </div>
                      </div>
                      <span className="font-mono-tech text-[9px] uppercase tracking-wider shrink-0 hidden sm:inline" style={{ color: 'var(--ink-muted)' }}>
                        {item.group}
                      </span>
                    </button>
                  );
                })
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
