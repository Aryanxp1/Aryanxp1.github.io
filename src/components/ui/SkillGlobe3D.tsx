import React, { useEffect, useRef, useState } from 'react';

interface SkillNode {
  label: string;
  domainId: string;
}

const SKILL_NODES: SkillNode[] = [
  { label: 'Python', domainId: 'ai-agents' },
  { label: 'PyTorch', domainId: 'ai-agents' },
  { label: 'C++20', domainId: 'systems' },
  { label: 'Rust', domainId: 'systems' },
  { label: 'FastAPI', domainId: 'systems' },
  { label: 'TypeScript', domainId: 'fullstack' },
  { label: 'React', domainId: 'fullstack' },
  { label: 'Three.js', domainId: 'fullstack' },
  { label: 'GSAP', domainId: 'fullstack' },
  { label: 'Statsmodels', domainId: 'data-econ' },
  { label: 'Pandas', domainId: 'data-econ' },
  { label: 'NumPy', domainId: 'data-econ' },
  { label: 'SciPy', domainId: 'data-econ' },
  { label: 'Qdrant Edge', domainId: 'ai-agents' },
  { label: 'SQLCipher', domainId: 'systems' },
  { label: 'Ollama SLMs', domainId: 'ai-agents' },
  { label: 'Bifrost', domainId: 'ai-agents' },
  { label: 'Tavily', domainId: 'ai-agents' },
  { label: 'Docker', domainId: 'systems' },
  { label: 'SQLite WAL', domainId: 'systems' },
  { label: 'CMake', domainId: 'systems' },
  { label: 'TabPFN', domainId: 'data-econ' },
  { label: 'Luau', domainId: 'fullstack' },
  { label: 'Next.js', domainId: 'fullstack' },
];

interface SkillGlobe3DProps {
  activeDomain: string;
  onSelectDomain: (domainId: string) => void;
  reducedMotion: boolean;
}

interface ProjectedPoint {
  x: number;
  y: number;
  z: number;
  scale: number;
  opacity: number;
  node: SkillNode;
}

export const SkillGlobe3D: React.FC<SkillGlobe3DProps> = ({
  activeDomain,
  onSelectDomain,
  reducedMotion,
}) => {
  const boxRef = useRef<HTMLDivElement | null>(null);
  const [projected, setProjected] = useState<ProjectedPoint[]>([]);

  useEffect(() => {
    const el = boxRef.current;
    const measureRadius = () => {
      const w = el?.clientWidth || 320;
      return Math.max(92, Math.min(144, (w - 96) / 2));
    };
    let radius = measureRadius();
    const computeBasePoints = (r: number) =>
      SKILL_NODES.map((node, i) => {
        const phi = Math.acos(1 - (2 * (i + 0.5)) / SKILL_NODES.length);
        const theta = Math.PI * (1 + Math.sqrt(5)) * i;
        return {
          x: r * Math.sin(phi) * Math.cos(theta),
          y: r * Math.sin(phi) * Math.sin(theta),
          z: r * Math.cos(phi),
          node,
        };
      });
    let basePoints = computeBasePoints(radius);

    let rotX = 0.25;
    let rotY = 0;
    let velX = 0.0025;
    let velY = 0.0055;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;

    const projectFrame = () => {
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      const next = basePoints.map((p) => {
        const x1 = p.x * cosY - p.z * sinY;
        const z1 = p.z * cosY + p.x * sinY;
        const y2 = p.y * cosX - z1 * sinX;
        const z2 = z1 * cosX + p.y * sinX;

        const depth = (z2 + radius) / (2 * radius);
        const scale = 0.68 + depth * 0.52;
        const opacity = 0.32 + depth * 0.68;

        return {
          x: x1,
          y: y2,
          z: z2,
          scale,
          opacity,
          node: p.node,
        };
      });

      next.sort((a, b) => a.z - b.z);
      setProjected(next);
    };

    projectFrame();
    const onResize = () => {
      radius = measureRadius();
      basePoints = computeBasePoints(radius);
      projectFrame();
    };
    window.addEventListener('resize', onResize);

    if (reducedMotion) {
      return () => window.removeEventListener('resize', onResize);
    }

    const onDown = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      velY = dx * 0.0045;
      velX = dy * 0.0045;
      lastX = e.clientX;
      lastY = e.clientY;
    };
    const onUp = () => {
      dragging = false;
    };

    el?.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerup', onUp);

    let raf = 0;
    const tick = () => {
      if (!dragging) {
        velX += (0.0018 - velX) * 0.03;
        velY += (0.0052 - velY) * 0.03;
      }
      rotY += velY;
      rotX += velX;
      projectFrame();
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
      el?.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
  }, [reducedMotion]);

  return (
    <div
      ref={boxRef}
      title="Drag to rotate 3D skill sphere · Click any skill"
      className="relative flex h-[300px] sm:h-[350px] w-full select-none items-center justify-center overflow-hidden rounded-2xl border-2 border-[var(--border-line)] bg-[var(--bg-surface)] shadow-[0_6px_28px_rgba(17,24,39,0.06)] dark:shadow-[0_12px_36px_rgba(0,0,0,0.45)] touch-pan-y cursor-grab active:cursor-grabbing"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-[280px] w-[280px] rounded-full border border-[var(--border-line)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-[200px] w-[200px] rounded-full border border-dashed border-[#33C09E]/35"
      />

      <div className="relative h-0 w-0">
        {projected.map((pt) => {
          const highlighted = pt.node.domainId === activeDomain;
          return (
            <button
              key={pt.node.label}
              type="button"
              onClick={() => onSelectDomain(pt.node.domainId)}
              style={{
                transform: `translate3d(${pt.x}px, ${pt.y}px, 0) translate(-50%, -50%) scale(${pt.scale})`,
                opacity: pt.opacity,
                zIndex: Math.round(pt.z + 200),
              }}
              className={`absolute whitespace-nowrap rounded-full border-2 px-3 py-1 font-display text-xs font-bold transition-colors ${
                highlighted
                  ? 'border-[#047857] bg-[#33C09E] text-[#090B0E] shadow-[0_4px_18px_rgba(51,192,158,0.35)]'
                  : 'border-[var(--border-line)] bg-[var(--bg-subtle)] text-[var(--text-primary)] hover:border-[#33C09E]'
              }`}
            >
              {pt.node.label}
            </button>
          );
        })}
      </div>

      <div className="pointer-events-none absolute bottom-3.5 left-4 right-4 flex items-center justify-between font-mono-tech text-[11px] font-semibold text-[var(--text-muted)]">
        <span>3D INTERACTIVE STACK SPHERE</span>
        <span className="text-[var(--accent-strong)]">DRAG TO ROTATE</span>
      </div>
    </div>
  );
};
