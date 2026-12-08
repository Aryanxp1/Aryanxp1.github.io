import React from 'react';
import { Search, Sparkles, ArrowUpRight, Sun, Moon } from 'lucide-react';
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
      <div className="h-[2px] w-full bg-[var(--border-muted)]">
        <div
          className="h-full bg-gradient-to-r from-[#33C09E] via-[#6FC3A8] to-[#047857] transition-[width] duration-150 ease-out"
          style={{ width: `${scrollPercent}%` }}
        />
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-5 pt-4 md:px-10 md:pt-5">
        {/* Highlighted Off-White Pill with Crisp Black Outline */}
        <button
          onClick={() => onNavigate('hero')}
          className="pointer-events-auto group flex items-center gap-2.5 rounded-full border-2 border-[#090B0E] bg-[#F5F5F2] px-4 py-2 text-[#090B0E] shadow-[0_3px_0_#090B0E] transition-all hover:-translate-y-0.5 hover:bg-[#FFFFFF]"
        >
          <span className="h-2.5 w-2.5 rounded-full bg-[#33C09E] ring-1 ring-[#090B0E]" />
          <span className="font-display text-sm font-bold tracking-tight text-[#090B0E]">
            Aryan<span className="text-[#047857]">.</span>
          </span>
          <span className="hidden font-mono-tech text-xs font-semibold text-[#4B5563] sm:inline">
            @{PROFILE.handle}
          </span>
        </button>

        {/* Highlighted Center Nav Bar — Off-White with Black Outline */}
        <nav
          aria-label="Primary"
          className="pointer-events-auto hidden items-center gap-1 rounded-full border-2 border-[#090B0E] bg-[#F5F5F2] p-1.5 shadow-[0_3px_0_#090B0E] md:flex"
        >
          {QUICK_LINKS.map((item) => {
            const active = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`rounded-full px-4 py-1.5 text-xs font-bold transition-all ${
                  active
                    ? 'border border-[#090B0E] bg-[#33C09E] text-[#090B0E]'
                    : 'text-[#374151] hover:bg-[#E5E7EB] hover:text-[#090B0E]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right Controls — Matching Off-White + Black Outline + Fixed Search Button */}
        <div className="pointer-events-auto flex items-center gap-2">
          <button
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="flex items-center gap-1.5 rounded-full border-2 border-[#090B0E] bg-[#F5F5F2] px-3.5 py-2 text-xs font-bold text-[#090B0E] shadow-[0_3px_0_#090B0E] transition-all hover:-translate-y-0.5 hover:bg-[#FFFFFF]"
          >
            {theme === 'dark' ? (
              <Sun className="h-3.5 w-3.5 text-[#047857]" />
            ) : (
              <Moon className="h-3.5 w-3.5 text-[#090B0E]" />
            )}
            <span className="hidden sm:inline">{theme === 'dark' ? 'Light' : 'Dark'}</span>
          </button>

          <button
            onClick={onToggleMotion}
            title={reducedMotion ? 'Enable shaders & motion' : 'Reduce motion'}
            className="hidden items-center gap-1.5 rounded-full border-2 border-[#090B0E] bg-[#F5F5F2] px-3.5 py-2 text-xs font-bold text-[#090B0E] shadow-[0_3px_0_#090B0E] transition-all hover:-translate-y-0.5 hover:bg-[#FFFFFF] lg:flex"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#047857]" />
            <span>{reducedMotion ? 'Calm' : 'FX On'}</span>
          </button>

          <button
            onClick={onOpenPalette}
            aria-label="Open quick search"
            className="flex items-center gap-2 rounded-full border-2 border-[#090B0E] bg-[#F5F5F2] px-3.5 py-2 text-xs font-bold text-[#090B0E] shadow-[0_3px_0_#090B0E] transition-all hover:-translate-y-0.5 hover:bg-[#FFFFFF]"
          >
            <Search className="h-3.5 w-3.5 text-[#047857]" />
            <span className="hidden sm:inline">Search</span>
            <kbd className="rounded border border-[#090B0E]/25 bg-white px-1.5 py-0.5 font-mono-tech text-[10px] font-bold text-[#090B0E]">
              Ctrl K
            </kbd>
          </button>

          <a
            href={PROFILE.links.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#090B0E] bg-[#33C09E] px-4 py-2 text-xs font-bold text-[#090B0E] shadow-[0_3px_0_#090B0E] transition-all hover:-translate-y-0.5 hover:bg-[#6FC3A8]"
          >
            <span>Connect</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </header>
  );
};
