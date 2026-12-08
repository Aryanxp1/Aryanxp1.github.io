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

const NAV_ITEMS = [
  { id: 'systems', label: 'Systems' },
  { id: 'capabilities', label: 'Capabilities' },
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
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-4 pt-4 md:px-8 md:pt-6">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-3">
        {/* Left Identity Monolith */}
        <button
          onClick={() => onNavigate('hero')}
          data-cursor="HOME"
          className="pointer-events-auto group flex items-center gap-3 rounded-full border border-[#1F222C] bg-[#0D0E12]/85 px-4 py-2 backdrop-blur-xl transition-colors hover:border-[#FF4D00]/60"
        >
          <span className="signal-dot h-2 w-2 rounded-full bg-[#FF4D00]" />
          <span className="font-display text-xs font-bold tracking-[0.14em] text-[#F4F1EA] uppercase">
            Aryan<span className="text-[#FF4D00]">.</span>xp1
          </span>
          <span className="hidden font-mono-tech text-[10px] tracking-[0.14em] text-[#8E92A0] sm:inline">
            // {String(scrollPercent).padStart(2, '0')}%
          </span>
        </button>

        {/* Center Floating Navigation Dock */}
        <nav
          aria-label="Primary"
          className="pointer-events-auto hidden items-center gap-1 rounded-full border border-[#1F222C] bg-[#0D0E12]/85 p-1.5 backdrop-blur-xl lg:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`rounded-full px-3.5 py-1.5 font-mono-tech text-[11px] uppercase tracking-[0.14em] transition-all duration-200 ${
                  isActive
                    ? 'bg-[#FF4D00] font-semibold text-[#060608]'
                    : 'text-[#8E92A0] hover:text-[#F4F1EA]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right Controls: Motion Toggle + Command Palette + LinkedIn */}
        <div className="pointer-events-auto flex items-center gap-2">
          <button
            onClick={onToggleMotion}
            title={reducedMotion ? 'Enable kinetic effects' : 'Reduce motion'}
            className={`hidden items-center gap-1.5 rounded-full border px-3 py-2 font-mono-tech text-[10px] uppercase tracking-[0.14em] backdrop-blur-xl transition-colors sm:flex ${
              reducedMotion
                ? 'border-[#1F222C] bg-[#0D0E12]/85 text-[#8E92A0]'
                : 'border-[#1F222C] bg-[#0D0E12]/85 text-[#F4F1EA] hover:border-[#00E5A3]/60'
            }`}
          >
            <Sparkles className="h-3 w-3 text-[#00E5A3]" />
            <span>{reducedMotion ? 'Static' : 'FX On'}</span>
          </button>

          <button
            onClick={onOpenPalette}
            data-cursor="CMD"
            className="flex items-center gap-2 rounded-full border border-[#1F222C] bg-[#0D0E12]/85 px-3.5 py-2 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#F4F1EA] backdrop-blur-xl transition-colors hover:border-[#FF4D00]/60"
          >
            <Command className="h-3.5 w-3.5 text-[#FF4D00]" />
            <span className="hidden sm:inline">Menu</span>
            <kbd className="rounded bg-[#1F222C] px-1.5 py-0.5 text-[10px] text-[#8E92A0]">
              ⌘K
            </kbd>
          </button>

          <a
            href={PROFILE.links.linkedin}
            target="_blank"
            rel="noreferrer"
            data-cursor="CONNECT"
            className="hidden items-center gap-1 rounded-full bg-[#F4F1EA] px-4 py-2 font-mono-tech text-[11px] font-semibold uppercase tracking-[0.14em] text-[#060608] transition-colors hover:bg-[#FF4D00] sm:flex"
          >
            <span>LinkedIn</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </header>
  );
};
