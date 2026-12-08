import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
  withBorderBeam?: boolean;
  tiltEnabled?: boolean;
  onClick?: () => void;
}

export const SpotlightCard: React.FC<SpotlightCardProps> = ({
  children,
  className = '',
  spotlightColor = 'rgba(51, 192, 158, 0.12)',
  withBorderBeam = false,
  tiltEnabled = false,
  onClick,
}) => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [pos, setPos] = useState({ x: 50, y: 50, active: false });

  const rxRaw = useMotionValue(0);
  const ryRaw = useMotionValue(0);
  const rotateX = useSpring(rxRaw, { stiffness: 220, damping: 24 });
  const rotateY = useSpring(ryRaw, { stiffness: 220, damping: 24 });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    setPos({ x: px, y: py, active: true });

    if (tiltEnabled) {
      rxRaw.set((0.5 - py / 100) * 8);
      ryRaw.set((px / 100 - 0.5) * 10);
    }
  };

  const handleLeave = () => {
    setPos((prev) => ({ ...prev, active: false }));
    rxRaw.set(0);
    ryRaw.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      onClick={onClick}
      style={
        tiltEnabled
          ? {
              transformPerspective: 1000,
              rotateX,
              rotateY,
            }
          : undefined
      }
      className={`group relative overflow-hidden rounded-2xl border-2 border-[var(--border-line)] bg-[var(--bg-surface)] shadow-[0_6px_28px_rgba(17,24,39,0.06)] dark:shadow-[0_12px_36px_rgba(0,0,0,0.45)] transition-all duration-300 hover:border-[#33C09E] ${className}`}
    >
      {/* BorderBeam Conic Sweep */}
      {withBorderBeam && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-[1px] rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            padding: '1.5px',
            mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
            WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
            maskComposite: 'exclude',
            WebkitMaskComposite: 'xor',
          }}
        >
          <div
            className="border-beam-ring absolute -inset-[100%]"
            style={{
              background:
                'conic-gradient(from 0deg, transparent 0deg 275deg, #33C09E 325deg, #6FC3A8 350deg, transparent 360deg)',
            }}
          />
        </div>
      )}

      {/* Cursor-Tracked Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: pos.active ? 1 : 0,
          background: `radial-gradient(420px circle at ${pos.x}% ${pos.y}%, ${spotlightColor}, transparent 62%)`,
        }}
      />

      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
};
