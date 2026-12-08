import React from 'react';
import { Command, Sparkles, ArrowUpRight, Sun, Moon } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface NavbarProps {
  scrollPercent: number;
  activeSection: string;
  theme: 'light' | 'dark';
  reducedMotion: boolean;
  onToggleTheme: () => void;
  onToggleMotion: () => void;
  onOpenPalette: () => void;
  onNavigate: (id: string) => void;
}

const QUICK_LINKS = [
  { id: 'systems', label: 'Work' },
  { id: 'capabilities', label: 'Expertise' },
  { id: 'archive', label: 'Archive' },
  { id: 'milestones', label: 'Track' },
  { id: 'contact', label: 'Contact' },
];

export const Navbar: React.FC<NavbarProps> = ({
  scrollPercent,
  activeSection,
  theme,
  reducedMotion,
  onToggleTheme,
  onToggleMotion,
  onOpenPalette,
  onNavigate,
}) => {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
      <div className="h-[2px] w-full bg-[var(--border-line)]">
        <div
          className="h-full bg-gradient-to-r from-[#33C09E] via-[#6FC3A8] to-[#047857] transition-[width] duration-150 ease-out"
          style={{ width: `${scrollPercent}%` }}
        />
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 pt-4 md:px-10 md:pt-5">
        <button
          onClick={() => onNavigate('hero')}
          className="pointer-events-auto group flex items-center gap-2.5 rounded-full border border-[var(--border-line)] bg-[var(--bg-surface)]/90 px-4 py-2 shadow-sm backdrop-blur-xl transition-colors hover:border-[#33C09E]"
        >
          <span className="h-2 w-2 rounded-full bg-[#33C09E] shadow-[0_0_8px_rgba(51,192,158,0.7)]" />
          <span className="font-display text-sm font-bold tracking-tight text-[var(--text-primary)]">
            Aryan<span className="text-[#33C09E]">.</span>
          </span>
          <span className="hidden font-mono-tech text-xs font-medium text-[var(--text-muted)] sm:inline">
            @{PROFILE.handle}
          </span>
        </button>

        <nav
          aria-label="Primary"
          className="pointer-events-auto hidden items-center gap-1 rounded-full border border-[var(--border-line)] bg-[var(--bg-surface)]/90 px-2 py-1.5 shadow-sm backdrop-blur-xl md:flex"
        >
          {QUICK_LINKS.map((item) => {
            const active = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`rounded-full px-4 py-1.5 text-xs font-bold transition-colors ${
                  active
                    ? 'bg-[#33C09E] text-[#090B0E]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="pointer-events-auto flex items-center gap-2">
          {/* Dark / Light Mode Toggle */}
          <button
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="flex items-center gap-1.5 rounded-full border border-[var(--border-line)] bg-[var(--bg-surface)]/90 px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)] shadow-sm backdrop-blur-xl transition-colors hover:border-[#33C09E]"
          >
            {theme === 'dark' ? (
              <Sun className="h-3.5 w-3.5 text-[#33C09E]" />
            ) : (
              <Moon className="h-3.5 w-3.5 text-[#047857]" />
            )}
            <span className="hidden sm:inline">{theme === 'dark' ? 'Light' : 'Dark'}</span>
          </button>

          <button
            onClick={onToggleMotion}
            title={reducedMotion ? 'Enable 3D & shaders' : 'Reduce motion'}
            className="hidden items-center gap-1.5 rounded-full border border-[var(--border-line)] bg-[var(--bg-surface)]/90 px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)] shadow-sm backdrop-blur-xl transition-colors hover:border-[#33C09E] lg:flex"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#33C09E]" />
            <span>{reducedMotion ? 'Calm' : '3D On'}</span>
          </button>

          <button
            onClick={onOpenPalette}
            className="flex items-center gap-2 rounded-full border border-[var(--border-line)] bg-[var(--bg-surface)]/90 px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)] shadow-sm backdrop-blur-xl transition-colors hover:border-[#33C09E]"
          >
            <Command className="h-3.5 w-3.5 text-[#33C09E]" />
            <kbd className="font-mono-tech text-[11px] text-[var(--text-muted)]">⌘K</kbd>
          </button>

          <a
            href={PROFILE.links.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-[var(--btn-bg)] px-4 py-2 text-xs font-bold text-[var(--btn-text)] transition-all hover:bg-[#33C09E] hover:text-[#090B0E]"
          >
            <span>Connect</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </header>
  );
};
