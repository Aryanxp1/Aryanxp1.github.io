import React, { useEffect, useRef, useState } from 'react';

interface MagneticCursorProps {
  reducedMotion: boolean;
}

export const MagneticCursor: React.FC<MagneticCursorProps> = ({ reducedMotion }) => {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const [cursorLabel, setCursorLabel] = useState<string>('');
  const [isHovering, setIsHovering] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (!finePointer || reducedMotion) {
      document.body.classList.remove('custom-cursor-active');
      setEnabled(false);
      return;
    }

    setEnabled(true);
    document.body.classList.add('custom-cursor-active');

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = 0;

    const onMove = (e: PointerEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }

      const target = (e.target as HTMLElement | null)?.closest('[data-cursor]');
      if (target) {
        const label = target.getAttribute('data-cursor') || '';
        setCursorLabel(label);
        setIsHovering(true);
      } else {
        const interactive = (e.target as HTMLElement | null)?.closest('a, button');
        setCursorLabel('');
        setIsHovering(Boolean(interactive));
      }
    };

    const tick = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onMove);
      document.body.classList.remove('custom-cursor-active');
    };
  }, [reducedMotion]);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[9999] -ml-1 -mt-1 h-2 w-2 rounded-full bg-[#FF4D00] mix-blend-difference transition-opacity duration-200"
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-[9998] flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border transition-[width,height,background-color,border-color] duration-200 ${
          cursorLabel
            ? 'h-14 w-auto min-w-[56px] border-[#FF4D00]/80 bg-[#FF4D00] px-3 text-[#060608]'
            : isHovering
              ? 'h-11 w-11 border-[#FF4D00]/70 bg-[#FF4D00]/10'
              : 'h-8 w-8 border-[#F4F1EA]/25 bg-transparent'
        }`}
      >
        {cursorLabel && (
          <span className="font-mono-tech text-[10px] font-bold tracking-[0.14em] uppercase whitespace-nowrap">
            {cursorLabel}
          </span>
        )}
      </div>
    </>
  );
};
