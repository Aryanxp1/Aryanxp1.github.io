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
      current += Math.floor(Math.random() * 16) + 12;
      if (current >= 100) {
        current = 100;
        setProgress(100);
        clearInterval(interval);
        setTimeout(() => setExiting(true), 140);
        setTimeout(() => onComplete(), 680);
      } else {
        setProgress(current);
      }
    }, 45);

    return () => clearInterval(interval);
  }, [onComplete, reducedMotion]);

  if (reducedMotion) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex flex-col justify-between bg-[#070709] px-6 py-8 transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] md:px-14 ${
        exiting ? '-translate-y-full' : 'translate-y-0'
      }`}
    >
      <div className="flex items-center justify-between text-xs text-[#A1A1AA]">
        <span className="font-mono-tech tracking-[0.18em] uppercase">{PROFILE.handle}</span>
        <span className="font-mono-tech tracking-[0.14em] text-[#E5C07B]">{PROFILE.coords}</span>
      </div>

      <div className="mx-auto flex w-full max-w-2xl flex-col gap-4">
        <div className="flex items-baseline justify-between gap-4">
          <span className="font-display text-2xl font-semibold tracking-tight text-[#F5F2EB] sm:text-4xl">
            {PROFILE.name}
          </span>
          <span className="font-mono-tech text-2xl font-medium tabular-nums text-[#E5C07B] sm:text-3xl">
            {String(progress).padStart(3, '0')}%
          </span>
        </div>
        <div className="h-[1px] w-full overflow-hidden bg-white/10">
          <div
            className="h-full bg-gradient-to-r from-[#E5C07B] to-[#7DD3FC] transition-all duration-100 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="flex items-center justify-between font-mono-tech text-[11px] text-[#6B6B76]">
        <span>{PROFILE.institution}</span>
        <span>PORTFOLIO // 2026</span>
      </div>
    </div>
  );
};
