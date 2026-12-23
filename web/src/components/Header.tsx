import { useEffect, useState } from 'react';
import { FileText, Menu, Moon, Search, Sun, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { BrandMark } from './PremiumIcons';

interface HeaderProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onOpenPalette: () => void;
  onOpenResume: () => void;
}

const NAV_ITEMS = [
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Competitive', href: '#codolio' },
  { label: 'Credentials', href: '#credentials' },
  { label: 'Contact', href: '#contact' },
];

export function Header({
  theme,
  onToggleTheme,
  onOpenPalette,
  onOpenResume,
}: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-200 ${
        scrolled || mobileOpen ? 'backdrop-blur-lg hairline-b' : ''
      }`}
      style={{
        backgroundColor: scrolled || mobileOpen ? 'var(--header-bg)' : 'transparent',
        paddingTop: 'env(safe-area-inset-top)',
      }}
    >
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 sm:gap-4">
        <a
          href="#top"
          className="flex items-center gap-2.5 group min-w-0 shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-lg"
        >
          <BrandMark className="w-8 h-8 sm:w-9 sm:h-9 transition-transform duration-200 group-hover:scale-105" />
          <div className="leading-tight">
            <div className="font-display font-semibold text-sm tracking-tight truncate" style={{ color: 'var(--ink)' }}>
              {PROFILE.name}
            </div>
            <div className="font-mono-tech text-[10px] tracking-wide hidden sm:block" style={{ color: 'var(--ink-muted)' }}>
              NIT Agartala
            </div>
          </div>
        </a>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="px-3 py-1.5 rounded-lg text-[13px] font-medium transition-colors hover:bg-[var(--surface)]"
              style={{ color: 'var(--ink-secondary)' }}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={onOpenPalette}
            className="hidden sm:inline-flex items-center gap-2 px-2.5 h-9 rounded-lg text-xs font-medium transition-colors cursor-pointer hover:bg-[var(--surface-hover)]"
            style={{
              backgroundColor: 'var(--surface)',
              border: '1px solid var(--border)',
              color: 'var(--ink-secondary)',
            }}
            aria-label="Quick search"
            title="Quick Search (Ctrl+K)"
          >
            <Search className="w-3.5 h-3.5" />
            <span className="font-mono-tech text-[10px]">⌘K</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg transition-colors cursor-pointer hover:bg-[var(--surface-hover)]"
            style={{
              backgroundColor: 'var(--surface)',
              border: '1px solid var(--border)',
              color: 'var(--ink-secondary)',
            }}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={onOpenResume}
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 h-9 rounded-lg text-xs font-semibold transition-all cursor-pointer hover:opacity-90"
            style={{
              backgroundColor: 'var(--accent)',
              color: 'var(--accent-ink)',
            }}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Resume</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg cursor-pointer"
            style={{
              backgroundColor: 'var(--surface)',
              border: '1px solid var(--border)',
              color: 'var(--ink)',
            }}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          className="md:hidden hairline-t px-3.5 pt-2 pb-4 space-y-1"
          style={{ backgroundColor: 'var(--surface)' }}
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="flex items-center px-3 min-h-[44px] rounded-xl text-sm font-medium transition-colors hover:bg-[var(--surface-hover)]"
              style={{ color: 'var(--ink)' }}
            >
              {item.label}
            </a>
          ))}
          <div className="pt-2 flex gap-2">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenResume();
              }}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 min-h-[44px] rounded-xl text-sm font-semibold cursor-pointer"
              style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }}
            >
              <FileText className="w-4 h-4" />
              <span>Resume</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenPalette();
              }}
              className="inline-flex items-center justify-center gap-1.5 px-4 min-h-[44px] rounded-xl text-sm font-medium cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-subtle)',
                border: '1px solid var(--border-strong)',
                color: 'var(--ink)',
              }}
              aria-label="Quick search"
            >
              <Search className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
