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
} from 'lucide-react';
import { PROFILE } from '../../data/portfolio';

interface DockItemSpec {
  id: string;
  label: string;
  icon: React.ReactNode;
  href?: string;
  sectionId?: string;
}

interface FloatingDockProps {
  activeSection: string;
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
          ? 'border-[#E5C07B]/60 bg-[#E5C07B]/15 text-[#E5C07B]'
          : 'border-white/[0.08] bg-white/[0.04] text-[#A1A1AA] hover:border-white/25 hover:text-[#F5F2EB]'
      }`}
    >
      {item.icon}
      {active && (
        <span className="absolute -bottom-1.5 h-1 w-1 rounded-full bg-[#E5C07B]" />
      )}
    </motion.div>
  );

  return (
    <div className="group relative flex flex-col items-center">
      {/* Tooltip */}
      <span className="pointer-events-none absolute -top-9 scale-90 whitespace-nowrap rounded-md border border-white/10 bg-[#0D0E12]/95 px-2.5 py-1 font-mono-tech text-[10px] tracking-wide text-[#F5F2EB] opacity-0 shadow-lg transition-all duration-150 group-hover:-top-10 group-hover:scale-100 group-hover:opacity-100">
        {item.label}
      </span>

      {item.href ? (
        <a href={item.href} target="_blank" rel="noreferrer" aria-label={item.label}>
          {inner}
        </a>
      ) : (
        <button
          onClick={() => item.sectionId && onNavigate(item.sectionId)}
          aria-label={item.label}
        >
          {inner}
        </button>
      )}
    </div>
  );
};

export const FloatingDock: React.FC<FloatingDockProps> = ({ activeSection, onNavigate }) => {
  const mouseX = useMotionValue(Infinity);

  const items: DockItemSpec[] = [
    { id: 'hero', sectionId: 'hero', label: 'Overview', icon: <Home className="h-4 w-4" /> },
    { id: 'systems', sectionId: 'systems', label: 'Flagship Systems', icon: <Layers className="h-4 w-4" /> },
    { id: 'capabilities', sectionId: 'capabilities', label: 'What I Know', icon: <Cpu className="h-4 w-4" /> },
    { id: 'shell', sectionId: 'interactive-shell', label: 'Terminal', icon: <Terminal className="h-4 w-4" /> },
    { id: 'archive', sectionId: 'archive', label: 'Archive', icon: <FolderGit2 className="h-4 w-4" /> },
    { id: 'milestones', sectionId: 'milestones', label: 'Milestones', icon: <Award className="h-4 w-4" /> },
    { id: 'contact', sectionId: 'contact', label: 'Contact', icon: <Mail className="h-4 w-4" /> },
    { id: 'github', href: PROFILE.links.github, label: 'GitHub', icon: <Github className="h-4 w-4" /> },
    { id: 'linkedin', href: PROFILE.links.linkedin, label: 'LinkedIn', icon: <Linkedin className="h-4 w-4" /> },
  ];

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-5 z-50 hidden justify-center md:flex">
      <motion.nav
        aria-label="Floating dock navigation"
        onMouseMove={(e) => mouseX.set(e.pageX)}
        onMouseLeave={() => mouseX.set(Infinity)}
        className="pointer-events-auto flex h-[58px] items-end gap-2.5 rounded-2xl border border-white/[0.09] bg-[#0D0E12]/80 px-3.5 pb-2.5 shadow-[0_16px_48px_rgba(0,0,0,0.65)] backdrop-blur-2xl"
      >
        {items.map((item, idx) => (
          <React.Fragment key={item.id}>
            {idx === 7 && <div className="mx-0.5 mb-1.5 h-6 w-px bg-white/10" />}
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
