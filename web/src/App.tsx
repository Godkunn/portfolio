import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { PROFILE, PROJECTS, type ProjectItem } from './data/portfolioData';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProjectsSection } from './components/ProjectsSection';
import { OpenSourceSection } from './components/OpenSourceSection';
import { CodolioSection } from './components/CodolioSection';
import { AchievementsAndSkills } from './components/AchievementsAndSkills';
import { ContactAndFooter } from './components/ContactAndFooter';
import { ProjectDrawer } from './components/ProjectDrawer';
import { CommandPalette } from './components/CommandPalette';
import { ResumeModal } from './components/ResumeModal';

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      const saved = localStorage.getItem('ayush-theme');
      if (saved === 'light' || saved === 'dark') return saved;
    } catch {
      // ignore storage errors
    }
    return 'dark';
  });

  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'light' ? '#F6F5F1' : '#0B0D10');
    try {
      localStorage.setItem('ayush-theme', theme);
    } catch {
      // ignore
    }
  }, [theme]);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2200);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      showToast(`Switched to ${next === 'dark' ? 'Dark' : 'Light'} mode`);
      return next;
    });
  }, [showToast]);

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      showToast(`Copied ${PROFILE.email}`);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      showToast(PROFILE.email);
    }
  }, [showToast]);

  const handleSelectProjectById = useCallback((id: string) => {
    const found = PROJECTS.find((p) => p.id === id);
    if (found) setSelectedProject(found);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col">
        <Header
          theme={theme}
          onToggleTheme={toggleTheme}
          onOpenPalette={() => setPaletteOpen(true)}
          onOpenResume={() => setResumeOpen(true)}
        />

        <main className="flex-1">
          <Hero
            copiedEmail={copiedEmail}
            onCopyEmail={handleCopyEmail}
            onOpenResume={() => setResumeOpen(true)}
            onSelectProject={handleSelectProjectById}
          />
          <ProjectsSection onOpenProject={setSelectedProject} />
          <OpenSourceSection />
          <CodolioSection />
          <AchievementsAndSkills />
        </main>

        <ContactAndFooter
          copiedEmail={copiedEmail}
          onCopyEmail={handleCopyEmail}
          onOpenResume={() => setResumeOpen(true)}
        />

        <ProjectDrawer
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />

        <CommandPalette
          open={paletteOpen}
          theme={theme}
          onClose={() => setPaletteOpen(false)}
          onSelectProject={setSelectedProject}
          onToggleTheme={toggleTheme}
          onCopyEmail={handleCopyEmail}
          onOpenResume={() => setResumeOpen(true)}
        />

        <ResumeModal
          open={resumeOpen}
          onClose={() => setResumeOpen(false)}
        />

        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              role="status"
              aria-live="polite"
              className="fixed left-1/2 -translate-x-1/2 z-[60] px-4 py-2 rounded-full flex items-center gap-2 text-xs font-medium no-print max-w-[92vw]"
              style={{
                bottom: 'calc(1.25rem + env(safe-area-inset-bottom))',
                backgroundColor: 'var(--surface-elevated)',
                border: '1px solid var(--accent-border)',
                color: 'var(--ink)',
                boxShadow: 'var(--shadow-lg)',
              }}
            >
              <Check className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--emerald)' }} />
              <span className="truncate">{toast}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
