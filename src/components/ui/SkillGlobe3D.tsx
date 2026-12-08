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
    const radius = 148;
    // Precompute Fibonacci sphere coordinates
    const basePoints = SKILL_NODES.map((node, i) => {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / SKILL_NODES.length);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      return {
        x: radius * Math.sin(phi) * Math.cos(theta),
        y: radius * Math.sin(phi) * Math.sin(theta),
        z: radius * Math.cos(phi),
        node,
      };
    });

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

        const depth = (z2 + radius) / (2 * radius); // 0 back -> 1 front
        const scale = 0.68 + depth * 0.52;
        const opacity = 0.26 + depth * 0.74;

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
    if (reducedMotion) return;

    const el = boxRef.current;
    const onDown = (e: PointerEvent) => {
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
      el?.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
  }, [reducedMotion]);

  return (
    <div
      ref={boxRef}
      title="Drag to spin 3D skill sphere · Click any skill to filter"
      className="relative flex h-[360px] w-full select-none items-center justify-center overflow-hidden rounded-2xl border border-white/[0.14] bg-[#090B0F] cursor-grab active:cursor-grabbing"
    >
      {/* Subtle Concentric Orbital Rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-[290px] w-[290px] rounded-full border border-white/[0.06]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-[210px] w-[210px] rounded-full border border-dashed border-[#E5C07B]/20"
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
              className={`absolute whitespace-nowrap rounded-full border px-3 py-1 font-display text-xs font-bold transition-colors ${
                highlighted
                  ? 'border-[#E5C07B] bg-[#E5C07B] text-[#070709] shadow-[0_0_20px_rgba(229,192,123,0.4)]'
                  : 'border-white/[0.16] bg-[#12151D]/95 text-[#F5F2EB] hover:border-[#7DD3FC]'
              }`}
            >
              {pt.node.label}
            </button>
          );
        })}
      </div>

      <div className="pointer-events-none absolute bottom-3.5 left-4 right-4 flex items-center justify-between font-mono-tech text-[11px] font-medium text-[#A1A1AA]">
        <span>3D INTERACTIVE STACK SPHERE</span>
        <span className="text-[#E5C07B]">DRAG TO ROTATE</span>
      </div>
    </div>
  );
};
