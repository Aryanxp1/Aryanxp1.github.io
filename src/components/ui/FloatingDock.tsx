import React, { useRef } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
} from 'motion/react';
import {
  Home,
  Layers,
  Cpu,
  FolderGit2,
  Award,
  Terminal,
  Mail,
  Github,
  Linkedin,
  Sun,
  Moon,
} from 'lucide-react';
import { PROFILE } from '../../data/portfolio';

interface DockItemSpec {
  id: string;
  label: string;
  icon: React.ReactNode;
  href?: string;
  sectionId?: string;
  onClick?: () => void;
}

interface FloatingDockProps {
  activeSection: string;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onNavigate: (id: string) => void;
}

const DockButton: React.FC<{
  item: DockItemSpec;
  mouseX: MotionValue<number>;
  active: boolean;
  onNavigate: (id: string) => void;
}> = ({ item, mouseX, active, onNavigate }) => {
  const ref = useRef<HTMLDivElement | null>(null);

  const distance = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  const widthSync = useTransform(distance, [-120, 0, 120], [38, 56, 38]);
  const width = useSpring(widthSync, { mass: 0.1, stiffness: 200, damping: 14 });

  const inner = (
    <motion.div
      ref={ref}
      style={{ width, height: width }}
      className={`relative flex items-center justify-center rounded-xl border transition-colors ${
        active
          ? 'border-[#33C09E] bg-[var(--accent-wash)] text-[var(--accent-strong)]'
          : 'border-[var(--border-line)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:border-[#33C09E] hover:text-[var(--text-primary)]'
      }`}
    >
      {item.icon}
      {active && (
        <span className="absolute -bottom-1.5 h-1 w-1 rounded-full bg-[#33C09E]" />
      )}
    </motion.div>
  );

  return (
    <div className="group relative flex flex-col items-center">
      <span className="pointer-events-none absolute -top-9 scale-90 whitespace-nowrap rounded-md border border-[var(--border-line)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono-tech text-[10px] font-semibold text-[var(--text-primary)] opacity-0 shadow-lg transition-all duration-150 group-hover:-top-10 group-hover:scale-100 group-hover:opacity-100">
        {item.label}
      </span>

      {item.href ? (
        <a href={item.href} target="_blank" rel="noreferrer" aria-label={item.label}>
          {inner}
        </a>
      ) : (
        <button
          onClick={() => (item.onClick ? item.onClick() : item.sectionId && onNavigate(item.sectionId))}
          aria-label={item.label}
        >
          {inner}
        </button>
      )}
    </div>
  );
};

export const FloatingDock: React.FC<FloatingDockProps> = ({
  activeSection,
  theme,
  onToggleTheme,
  onNavigate,
}) => {
  const mouseX = useMotionValue(Infinity);

  const items: DockItemSpec[] = [
    { id: 'hero', sectionId: 'hero', label: 'Overview', icon: <Home className="h-4 w-4" /> },
    { id: 'systems', sectionId: 'systems', label: 'Selected Systems', icon: <Layers className="h-4 w-4" /> },
    { id: 'capabilities', sectionId: 'capabilities', label: 'Expertise', icon: <Cpu className="h-4 w-4" /> },
    { id: 'shell', sectionId: 'interactive-shell', label: 'Terminal', icon: <Terminal className="h-4 w-4" /> },
    { id: 'archive', sectionId: 'archive', label: 'Archive', icon: <FolderGit2 className="h-4 w-4" /> },
    { id: 'milestones', sectionId: 'milestones', label: 'Track Record', icon: <Award className="h-4 w-4" /> },
    { id: 'contact', sectionId: 'contact', label: 'Contact', icon: <Mail className="h-4 w-4" /> },
    { id: 'github', href: PROFILE.links.github, label: 'GitHub', icon: <Github className="h-4 w-4" /> },
    { id: 'linkedin', href: PROFILE.links.linkedin, label: 'LinkedIn', icon: <Linkedin className="h-4 w-4" /> },
    {
      id: 'theme',
      onClick: onToggleTheme,
      label: theme === 'dark' ? 'Light Mode' : 'Dark Mode',
      icon: theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />,
    },
  ];

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-5 z-50 hidden justify-center md:flex">
      <motion.nav
        aria-label="Floating dock navigation"
        onMouseMove={(e) => mouseX.set(e.pageX)}
        onMouseLeave={() => mouseX.set(Infinity)}
        className="pointer-events-auto flex h-[58px] items-end gap-2 rounded-2xl border border-[var(--border-line)] bg-[var(--bg-surface)]/90 px-3.5 pb-2.5 shadow-[0_14px_40px_rgba(17,24,39,0.12)] dark:shadow-[0_16px_48px_rgba(0,0,0,0.6)] backdrop-blur-2xl"
      >
        {items.map((item, idx) => (
          <React.Fragment key={item.id}>
            {idx === 7 && <div className="mx-0.5 mb-1.5 h-6 w-px bg-[var(--border-line)]" />}
            <DockButton
              item={item}
              mouseX={mouseX}
              active={activeSection === item.sectionId}
              onNavigate={onNavigate}
            />
          </React.Fragment>
        ))}
      </motion.nav>
    </div>
  );
};
