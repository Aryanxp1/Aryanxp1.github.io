import React, { useEffect, useState } from 'react';
import { PROFILE } from '../data/portfolio';

interface PreloaderProps {
  onComplete: () => void;
  reducedMotion: boolean;
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete, reducedMotion }) => {
  const [progress, setProgress] = useState(reducedMotion ? 100 : 0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (reducedMotion) {
      onComplete();
      return;
    }

    let current = 0;
    const interval = setInterval(() => {
      current += Math.floor(Math.random() * 16) + 14;
      if (current >= 100) {
        current = 100;
        setProgress(100);
        clearInterval(interval);
        setTimeout(() => setExiting(true), 120);
        setTimeout(() => onComplete(), 640);
      } else {
        setProgress(current);
      }
    }, 40);

    return () => clearInterval(interval);
  }, [onComplete, reducedMotion]);

  if (reducedMotion) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex flex-col justify-between bg-[var(--bg-canvas)] px-6 py-8 transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] md:px-14 ${
        exiting ? '-translate-y-full' : 'translate-y-0'
      }`}
    >
      <div className="flex items-center justify-between text-xs font-semibold text-[var(--text-secondary)]">
        <span className="font-mono-tech tracking-[0.18em] uppercase">{PROFILE.handle}</span>
        <span className="font-mono-tech tracking-[0.14em] text-[var(--accent-strong)]">{PROFILE.coords}</span>
      </div>

      <div className="mx-auto flex w-full max-w-2xl flex-col gap-4">
        <div className="flex items-baseline justify-between gap-4">
          <span className="font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl">
            {PROFILE.name}
          </span>
          <span className="font-mono-tech text-2xl font-bold tabular-nums text-[#33C09E] sm:text-3xl">
            {String(progress).padStart(3, '0')}%
          </span>
        </div>
        <div className="h-[2px] w-full overflow-hidden bg-[var(--border-line)]">
          <div
            className="h-full bg-[#33C09E] transition-all duration-100 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="flex items-center justify-between font-mono-tech text-xs font-medium text-[var(--text-muted)]">
        <span>{PROFILE.institution}</span>
        <span>PORTFOLIO // 2026</span>
      </div>
    </div>
  );
};
