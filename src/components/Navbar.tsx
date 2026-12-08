import React from 'react';
import { Command, Sparkles, ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface NavbarProps {
  scrollPercent: number;
  activeSection: string;
  reducedMotion: boolean;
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
  reducedMotion,
  onToggleMotion,
  onOpenPalette,
  onNavigate,
}) => {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
      {/* Hairline Scroll Progress Bar */}
      <div className="h-[2px] w-full bg-white/[0.04]">
        <div
          className="h-full bg-gradient-to-r from-[#E5C07B] via-[#F5F2EB] to-[#7DD3FC] transition-[width] duration-150 ease-out"
          style={{ width: `${scrollPercent}%` }}
        />
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 pt-4 md:px-10 md:pt-5">
        {/* Monogram Pill */}
        <button
          onClick={() => onNavigate('hero')}
          className="pointer-events-auto group flex items-center gap-2.5 rounded-full border border-white/[0.08] bg-[#0D0E12]/75 px-4 py-2 backdrop-blur-xl transition-colors hover:border-[#E5C07B]/40"
        >
          <span className="h-2 w-2 rounded-full bg-[#34D399] shadow-[0_0_8px_rgba(52,211,153,0.7)]" />
          <span className="font-display text-sm font-semibold tracking-tight text-[#F5F2EB]">
            Aryan<span className="text-[#E5C07B]">.</span>
          </span>
          <span className="hidden font-mono-tech text-[11px] text-[#6B6B76] sm:inline">
            @{PROFILE.handle}
          </span>
        </button>

        {/* Minimal Text Navigation (Mobile/Tablet & Clean Top) */}
        <nav
          aria-label="Primary"
          className="pointer-events-auto hidden items-center gap-1 rounded-full border border-white/[0.08] bg-[#0D0E12]/75 px-2 py-1.5 backdrop-blur-xl md:flex"
        >
          {QUICK_LINKS.map((item) => {
            const active = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`rounded-full px-3.5 py-1 text-xs font-medium transition-colors ${
                  active
                    ? 'bg-white/[0.1] text-[#F5F2EB]'
                    : 'text-[#A1A1AA] hover:text-[#F5F2EB]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="pointer-events-auto flex items-center gap-2">
          <button
            onClick={onToggleMotion}
            title={reducedMotion ? 'Enable shaders & animations' : 'Reduce motion'}
            className="hidden items-center gap-1.5 rounded-full border border-white/[0.08] bg-[#0D0E12]/75 px-3 py-2 text-xs text-[#A1A1AA] backdrop-blur-xl transition-colors hover:border-white/20 hover:text-[#F5F2EB] sm:flex"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#E5C07B]" />
            <span>{reducedMotion ? 'Calm' : 'Shaders'}</span>
          </button>

          <button
            onClick={onOpenPalette}
            className="flex items-center gap-2 rounded-full border border-white/[0.08] bg-[#0D0E12]/75 px-3.5 py-2 text-xs text-[#F5F2EB] backdrop-blur-xl transition-colors hover:border-[#E5C07B]/40"
          >
            <Command className="h-3.5 w-3.5 text-[#E5C07B]" />
            <kbd className="font-mono-tech text-[10px] text-[#A1A1AA]">⌘K</kbd>
          </button>

          <a
            href={PROFILE.links.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F2EB] px-4 py-2 text-xs font-semibold text-[#070709] transition-all hover:bg-[#E5C07B]"
          >
            <span>Connect</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </header>
  );
};
