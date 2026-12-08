import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Search,
  Sparkles,
  ArrowUpRight,
  Sun,
  Moon,
  Home,
  Layers,
  Cpu,
  FolderGit2,
  Mail,
} from 'lucide-react';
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

const NAV_ITEMS = [
  { id: 'hero', label: 'Home', icon: Home },
  { id: 'systems', label: 'Work', icon: Layers },
  { id: 'capabilities', label: 'Expertise', icon: Cpu },
  { id: 'archive', label: 'Archive', icon: FolderGit2 },
  { id: 'contact', label: 'Contact', icon: Mail },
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
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 90);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isCollapsed = isScrolled && !isHovered;

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
      {/* Scroll Progress Hairline */}
      <div className="h-[2px] w-full bg-[var(--border-muted)]">
        <div
          className="h-full bg-gradient-to-r from-[#33C09E] via-[#6FC3A8] to-[#047857] transition-[width] duration-150 ease-out"
          style={{ width: `${scrollPercent}%` }}
        />
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-center px-4 pt-4 md:px-10 md:pt-5">
        <motion.div
          layout
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className={`pointer-events-auto flex items-center justify-between gap-2 rounded-full border-2 border-[#090B0E] bg-[#DCDAD3] text-[#090B0E] shadow-[0_4px_0_#090B0E] transition-all ${
            isCollapsed ? 'px-2.5 py-1.5' : 'w-full px-3 py-2 md:px-4'
          }`}
        >
          {/* Left Identity (Hidden in collapsed icon mode) */}
          <AnimatePresence initial={false}>
            {!isCollapsed && (
              <motion.button
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: 'auto' }}
                exit={{ opacity: 0, width: 0 }}
                transition={{ duration: 0.2 }}
                onClick={() => onNavigate('hero')}
                className="flex shrink-0 items-center gap-2 overflow-hidden rounded-full px-2 py-1"
              >
                <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#33C09E] ring-1 ring-[#090B0E]" />
                <span className="whitespace-nowrap font-display text-sm font-bold tracking-tight text-[#090B0E]">
                  Aryan<span className="text-[#047857]">.</span>
                </span>
                <span className="hidden whitespace-nowrap font-mono-tech text-xs font-semibold text-[#374151] lg:inline">
                  @{PROFILE.handle}
                </span>
              </motion.button>
            )}
          </AnimatePresence>

          {/* Center Navigation: Collapses to 5 Main Icons on Scroll, Expands on Hover */}
          <nav aria-label="Primary" className="flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active =
                activeSection === item.id ||
                (item.id === 'archive' && activeSection === 'milestones');

              return (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  title={item.label}
                  aria-label={item.label}
                  className={`group relative flex items-center gap-1.5 rounded-full font-bold transition-all ${
                    isCollapsed ? 'p-2.5' : 'px-3.5 py-1.5 text-xs'
                  } ${
                    active
                      ? 'border border-[#090B0E] bg-[#33C09E] text-[#090B0E]'
                      : 'text-[#1F2937] hover:bg-[#C9C6BE] hover:text-[#090B0E]'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  {!isCollapsed && (
                    <span className="hidden whitespace-nowrap md:inline">{item.label}</span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Action Controls */}
          <div className="flex shrink-0 items-center gap-1.5">
            {!isCollapsed ? (
              <>
                <button
                  onClick={onToggleTheme}
                  aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                  className="flex items-center gap-1.5 rounded-full border border-[#090B0E]/30 bg-[#E6E4DD] px-3 py-1.5 text-xs font-bold text-[#090B0E] transition-colors hover:border-[#090B0E]"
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
                  title={reducedMotion ? 'Enable shaders' : 'Reduce motion'}
                  className="hidden items-center gap-1.5 rounded-full border border-[#090B0E]/30 bg-[#E6E4DD] px-3 py-1.5 text-xs font-bold text-[#090B0E] transition-colors hover:border-[#090B0E] lg:flex"
                >
                  <Sparkles className="h-3.5 w-3.5 text-[#047857]" />
                  <span>{reducedMotion ? 'Calm' : 'FX On'}</span>
                </button>

                <button
                  onClick={onOpenPalette}
                  aria-label="Search"
                  className="flex items-center gap-1.5 rounded-full border border-[#090B0E]/30 bg-[#E6E4DD] px-3 py-1.5 text-xs font-bold text-[#090B0E] transition-colors hover:border-[#090B0E]"
                >
                  <Search className="h-3.5 w-3.5 text-[#047857]" />
                  <span className="hidden sm:inline">Search</span>
                </button>

                <a
                  href={PROFILE.links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-[#090B0E] bg-[#33C09E] px-3.5 py-1.5 text-xs font-bold text-[#090B0E] transition-colors hover:bg-[#6FC3A8]"
                >
                  <span>Connect</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </>
            ) : (
              <button
                onClick={onOpenPalette}
                title="Search (Ctrl+K)"
                aria-label="Search"
                className="rounded-full p-2.5 text-[#1F2937] transition-colors hover:bg-[#C9C6BE] hover:text-[#090B0E]"
              >
                <Search className="h-4 w-4" />
              </button>
            )}
          </div>
        </motion.div>
      </div>
    </header>
  );
};
