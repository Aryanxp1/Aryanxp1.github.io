import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  Sparkles,
  Sun,
  Moon,
  Home,
  Layers,
  Cpu,
  FolderGit2,
  Mail,
} from 'lucide-react';

interface NavbarProps {
  scrollPercent: number;
  activeSection: string;
  theme: 'light' | 'dark';
  reducedMotion: boolean;
  onToggleTheme: () => void;
  onToggleMotion: () => void;
  onOpenPalette?: () => void;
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

  const canHover =
    typeof window !== 'undefined' ? window.matchMedia('(hover: hover)').matches : true;
  const isCollapsed = isScrolled && !(canHover && isHovered);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
      {/* Scroll Progress Hairline */}
      <div className="h-[2px] w-full bg-[var(--border-muted)]">
        <div
          className="h-full bg-gradient-to-r from-[#33C09E] via-[#6FC3A8] to-[#047857] transition-[width] duration-150 ease-out"
          style={{ width: `${scrollPercent}%` }}
        />
      </div>

      <div className="mx-auto flex max-w-5xl items-center justify-center px-3 pt-3 sm:px-4 sm:pt-4 md:pt-5">
        <motion.div
          layout
          onMouseEnter={() => canHover && setIsHovered(true)}
          onMouseLeave={() => canHover && setIsHovered(false)}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className={`pointer-events-auto flex max-w-full items-center justify-between gap-1 sm:gap-2 rounded-full border-2 border-[#090B0E] bg-[#DCDAD3] text-[#090B0E] shadow-[0_4px_0_#090B0E] transition-all ${
            isCollapsed ? 'px-2 py-1.5 sm:px-2.5' : 'px-2 py-1.5 sm:px-3 sm:py-2 md:px-4'
          }`}
        >
          {/* 5 Main Navigation Buttons */}
          <nav aria-label="Primary" className="flex items-center gap-0.5 sm:gap-1">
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
                  className={`flex items-center gap-1.5 rounded-full font-bold transition-all ${
                    isCollapsed ? 'p-2 sm:p-2.5' : 'p-2 sm:px-3.5 sm:py-1.5 sm:text-xs'
                  } ${
                    active
                      ? 'border border-[#090B0E] bg-[#33C09E] text-[#090B0E]'
                      : 'text-[#1F2937] hover:bg-[#C9C6BE] hover:text-[#090B0E]'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  {!isCollapsed && (
                    <span className="hidden whitespace-nowrap sm:inline">{item.label}</span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Divider */}
          <div className="h-5 w-px bg-[#090B0E]/20" />

          {/* 2 Clear Utility Buttons: Theme Switch & Background Motion Switch */}
          <div className="flex shrink-0 items-center gap-1 sm:gap-1.5">
            <button
              onClick={onToggleTheme}
              title={theme === 'dark' ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
              aria-label={theme === 'dark' ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
              className={`flex items-center gap-1.5 rounded-full border border-[#090B0E]/30 bg-[#E6E4DD] font-bold text-[#090B0E] transition-colors hover:border-[#090B0E] ${
                isCollapsed ? 'p-2 sm:p-2.5' : 'p-2 sm:px-3.5 sm:py-1.5 sm:text-xs'
              }`}
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4 shrink-0 text-[#047857]" />
              ) : (
                <Moon className="h-4 w-4 shrink-0 text-[#090B0E]" />
              )}
              {!isCollapsed && (
                <span className="hidden whitespace-nowrap md:inline">
                  {theme === 'dark' ? 'Light Theme' : 'Dark Theme'}
                </span>
              )}
            </button>

            <button
              onClick={onToggleMotion}
              title={reducedMotion ? 'Turn Visual Effects On' : 'Turn Visual Effects Off'}
              aria-label={reducedMotion ? 'Turn Visual Effects On' : 'Turn Visual Effects Off'}
              className={`flex items-center gap-1.5 rounded-full border border-[#090B0E]/30 bg-[#E6E4DD] font-bold text-[#090B0E] transition-colors hover:border-[#090B0E] ${
                isCollapsed ? 'p-2 sm:p-2.5' : 'p-2 sm:px-3.5 sm:py-1.5 sm:text-xs'
              }`}
            >
              <Sparkles
                className={`h-4 w-4 shrink-0 ${
                  reducedMotion ? 'text-[#6B7280]' : 'text-[#047857]'
                }`}
              />
              {!isCollapsed && (
                <span className="hidden whitespace-nowrap md:inline">
                  {reducedMotion ? 'Effects: Off' : 'Effects: On'}
                </span>
              )}
            </button>
          </div>
        </motion.div>
      </div>
    </header>
  );
};
