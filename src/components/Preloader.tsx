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
      current += Math.floor(Math.random() * 14) + 8;
      if (current >= 100) {
        current = 100;
        setProgress(100);
        clearInterval(interval);
        setTimeout(() => setExiting(true), 180);
        setTimeout(() => onComplete(), 720);
      } else {
        setProgress(current);
      }
    }, 55);

    return () => clearInterval(interval);
  }, [onComplete, reducedMotion]);

  if (reducedMotion) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex flex-col justify-between bg-[#060608] px-6 py-8 transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] md:px-12 ${
        exiting ? '-translate-y-full' : 'translate-y-0'
      }`}
    >
      <div className="flex items-center justify-between border-b border-[#1F222C] pb-4">
        <span className="font-mono-tech text-xs tracking-[0.22em] text-[#8E92A0]">
          SYS.BOOT // {PROFILE.handle.toUpperCase()}
        </span>
        <span className="font-mono-tech text-xs tracking-[0.18em] text-[#FF4D00]">
          {PROFILE.coords}
        </span>
      </div>

      <div className="my-auto flex flex-col gap-3">
        <p className="font-mono-tech text-xs uppercase tracking-[0.28em] text-[#8E92A0]">
          Initializing Portfolio Telemetry
        </p>
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="font-display text-4xl font-extrabold tracking-tight text-[#F4F1EA] sm:text-6xl md:text-7xl">
            ARYAN<span className="text-[#FF4D00]">.</span>
          </h2>
          <span className="font-mono-tech text-5xl font-bold tabular-nums text-[#F4F1EA] sm:text-7xl">
            {String(progress).padStart(3, '0')}
          </span>
        </div>
        <div className="mt-2 h-[2px] w-full overflow-hidden bg-[#1F222C]">
          <div
            className="h-full bg-[#FF4D00] transition-all duration-100 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="flex items-center justify-between font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#8E92A0]">
        <span>{PROFILE.institution}</span>
        <span>REV // 2026.12</span>
      </div>
    </div>
  );
};
