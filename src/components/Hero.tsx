import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRight, ArrowUpRight, Terminal, ShieldCheck, Cpu } from 'lucide-react';
import { MARQUEE_TOKENS, PROFILE } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

interface HeroProps {
  ready: boolean;
  reducedMotion: boolean;
  scrollVelocityRef: React.MutableRefObject<number>;
  onNavigate: (id: string) => void;
  onOpenTerminal: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  ready,
  reducedMotion,
  scrollVelocityRef,
  onNavigate,
  onOpenTerminal,
}) => {
  const heroRef = useRef<HTMLElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const marqueeTrackRef = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });

  useEffect(() => {
    if (!ready || reducedMotion || !heroRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 44,
        opacity: 0,
        duration: 0.95,
        stagger: 0.08,
        ease: 'power4.out',
        clearProps: 'transform',
      });

      // Scroll-scrubbed parallax drift on the hero editorial block
      gsap.to('.hero-parallax-main', {
        yPercent: -12,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, heroRef);

    return () => ctx.revert();
  }, [ready, reducedMotion]);

  // Velocity-reactive infinite marquee loop
  useEffect(() => {
    if (reducedMotion || !marqueeTrackRef.current) return;
    const track = marqueeTrackRef.current;
    let x = 0;
    let raf = 0;
    let dir = -1;

    const step = () => {
      const vel = scrollVelocityRef.current;
      if (Math.abs(vel) > 0.4) {
        dir = vel > 0 ? -1 : 1;
      }
      const boost = Math.min(Math.abs(vel) * 0.28, 12);
      x += dir * (0.9 + boost);

      const halfWidth = track.scrollWidth / 2;
      if (halfWidth > 0) {
        if (x <= -halfWidth) x += halfWidth;
        if (x >= 0) x -= halfWidth;
      }

      track.style.transform = `translate3d(${x}px, 0, 0)`;
      raf = requestAnimationFrame(step);
    };

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [reducedMotion, scrollVelocityRef]);

  const handleCardMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 14,
      ry: (px - 0.5) * 16,
      gx: px * 100,
      gy: py * 100,
    });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative flex min-h-screen flex-col justify-between overflow-hidden pt-28 pb-6 md:pt-36"
    >
      <div className="hero-parallax-main mx-auto w-full max-w-[1440px] flex-1 px-6 md:px-12">
        {/* Top Metadata Strip */}
        <div className="hero-stagger mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#1F222C] pb-4 font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#8E92A0]">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-2 text-[#00E5A3]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#00E5A3]" />
              Available for High-Impact Engineering
            </span>
            <span className="hidden text-[#1F222C] md:inline">|</span>
            <span className="hidden md:inline">{PROFILE.location}</span>
          </div>
          <div className="flex items-center gap-4">
            <span>MMMUT B.TECH CSE</span>
            <span className="text-[#FF4D00]">HANDLE // {PROFILE.handle}</span>
          </div>
        </div>

        {/* Main Editorial Split */}
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Typographic Column */}
          <div className="lg:col-span-7 xl:col-span-8">
            <div className="hero-stagger mb-5 inline-flex items-center gap-2.5 rounded-full border border-[#1F222C] bg-[#0D0E12]/90 px-3.5 py-1.5">
              <Cpu className="h-3.5 w-3.5 text-[#FF4D00]" />
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#F4F1EA]">
                AI Systems · Econometrics · C++20 & Storage Cores
              </span>
            </div>

            <h1 className="hero-stagger font-display text-[clamp(2.85rem,7.2vw,6.8rem)] font-extrabold leading-[0.92] tracking-[-0.04em] text-[#F4F1EA]">
              ARYAN
              <br />
              VISHWAKARMA
              <span className="text-[#FF4D00]">.</span>
            </h1>

            <p className="hero-stagger mt-6 max-w-2xl text-lg leading-relaxed text-[#8E92A0] md:text-2xl">
              I engineer{' '}
              <span className="font-serif-editorial text-2xl italic text-[#F4F1EA] md:text-3xl">
                statistically defensible
              </span>{' '}
              AI pipelines, chaos-tested agent observatories, and{' '}
              <span className="font-serif-editorial text-2xl italic text-[#FF4D00] md:text-3xl">
                zero-dependency
              </span>{' '}
              systems that hold up when real infrastructure breaks.
            </p>

            {/* Primary Magnetic Actions */}
            <div className="hero-stagger mt-9 flex flex-wrap items-center gap-4">
              <button
                onClick={() => onNavigate('systems')}
                data-cursor="EXPLORE"
                className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-[#FF4D00] px-7 py-4 font-mono-tech text-xs font-bold uppercase tracking-[0.18em] text-[#060608] transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98]"
              >
                <span>Inspect Flagship Systems</span>
                <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </button>

              <button
                onClick={onOpenTerminal}
                data-cursor="SHELL"
                className="inline-flex items-center gap-2.5 rounded-full border border-[#1F222C] bg-[#0D0E12]/90 px-6 py-4 font-mono-tech text-xs uppercase tracking-[0.16em] text-[#F4F1EA] transition-colors hover:border-[#F4F1EA]/50"
              >
                <Terminal className="h-4 w-4 text-[#00E5A3]" />
                <span>Launch Interactive Shell</span>
              </button>

              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noreferrer"
                data-cursor="GITHUB"
                className="inline-flex items-center gap-1.5 px-3 py-2 font-mono-tech text-xs uppercase tracking-[0.16em] text-[#8E92A0] transition-colors hover:text-[#F4F1EA]"
              >
                <span>GitHub / {PROFILE.handle}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>

            {/* Verified Telemetry Numbers */}
            <div className="hero-stagger mt-12 grid grid-cols-2 gap-4 border-t border-[#1F222C] pt-7 sm:grid-cols-4">
              {PROFILE.telemetry.map((item) => (
                <div key={item.label} className="group">
                  <div className="font-display text-3xl font-extrabold tracking-tight text-[#F4F1EA] transition-colors group-hover:text-[#FF4D00] md:text-4xl">
                    {item.value}
                  </div>
                  <div className="mt-1 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#8E92A0]">
                    {item.label}
                  </div>
                  <div className="mt-1 text-xs text-[#8E92A0]/80">{item.note}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Interactive 3D Dossier Card */}
          <div className="hero-stagger lg:col-span-5 xl:col-span-4">
            <div
              ref={cardRef}
              onPointerMove={handleCardMove}
              onPointerLeave={resetTilt}
              data-cursor="TILT"
              style={{
                transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                transition: 'transform 180ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
              className="tilt-card relative overflow-hidden rounded-2xl border border-[#1F222C] bg-[#0D0E12]/90 p-6 backdrop-blur-xl"
            >
              {/* Dynamic Specular Glare */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-60 transition-opacity duration-300"
                style={{
                  background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(255, 77, 0, 0.16), transparent 55%)`,
                }}
              />

              <div className="relative z-10">
                <div className="flex items-center justify-between border-b border-[#1F222C] pb-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={PROFILE.avatarUrl}
                      alt={PROFILE.name}
                      className="h-12 w-12 rounded-xl border border-[#1F222C] object-cover grayscale contrast-125 transition-all duration-300 hover:grayscale-0"
                    />
                    <div>
                      <div className="font-display text-sm font-bold text-[#F4F1EA]">
                        {PROFILE.name}
                      </div>
                      <div className="font-mono-tech text-[11px] text-[#FF4D00]">
                        @{PROFILE.handle} · cp:{PROFILE.cpHandle}
                      </div>
                    </div>
                  </div>
                  <ShieldCheck className="h-5 w-5 text-[#00E5A3]" />
                </div>

                {/* Live Architectural Telemetry SVG */}
                <div className="my-5 rounded-xl border border-[#1F222C] bg-[#060608]/90 p-4">
                  <div className="mb-2 flex items-center justify-between font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#8E92A0]">
                    <span>INDEX & CHAOS TELEMETRY</span>
                    <span className="text-[#00E5A3]">NOMINAL · 99.98%</span>
                  </div>
                  <svg viewBox="0 0 320 84" className="h-20 w-full overflow-visible">
                    <defs>
                      <linearGradient id="sigFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#FF4D00" stopOpacity="0.35" />
                        <stop offset="100%" stopColor="#FF4D00" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M0 62 L32 54 L64 58 L96 36 L128 42 L160 20 L192 31 L224 14 L256 26 L288 11 L320 18 L320 84 L0 84 Z"
                      fill="url(#sigFill)"
                    />
                    <path
                      d="M0 62 L32 54 L64 58 L96 36 L128 42 L160 20 L192 31 L224 14 L256 26 L288 11 L320 18"
                      fill="none"
                      stroke="#FF4D00"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <circle cx="160" cy="20" r="3.5" fill="#F4F1EA" />
                    <circle cx="288" cy="11" r="4" fill="#00E5A3" />
                  </svg>
                  <div className="mt-2 flex items-center justify-between font-mono-tech text-[10px] text-[#8E92A0]">
                    <span>JEVONS CPI Δ +0.42%</span>
                    <span>WAL CRC32 VERIFIED</span>
                  </div>
                </div>

                {/* Dossier Spec Rows */}
                <div className="space-y-2.5 font-mono-tech text-xs">
                  <div className="flex items-center justify-between border-b border-[#1F222C]/70 pb-2">
                    <span className="text-[#8E92A0]">INSTITUTION</span>
                    <span className="text-right text-[#F4F1EA]">MMMUT Gorakhpur</span>
                  </div>
                  <div className="flex items-center justify-between border-b border-[#1F222C]/70 pb-2">
                    <span className="text-[#8E92A0]">CHESS</span>
                    <span className="text-right text-[#F4F1EA]">Society Ambassador</span>
                  </div>
                  <div className="flex items-center justify-between border-b border-[#1F222C]/70 pb-2">
                    <span className="text-[#8E92A0]">CREED</span>
                    <span className="text-right text-[#FF4D00]">{PROFILE.creed}</span>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between pt-1">
                  <a
                    href={PROFILE.links.leetcode}
                    target="_blank"
                    rel="noreferrer"
                    className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#8E92A0] underline decoration-[#1F222C] underline-offset-4 transition-colors hover:text-[#F4F1EA] hover:decoration-[#FF4D00]"
                  >
                    LeetCode: aizen_xp
                  </a>
                  <a
                    href={PROFILE.links.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#F4F1EA] transition-colors hover:text-[#FF4D00]"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll-Velocity Kinetic Marquee */}
      <div className="mt-12 overflow-hidden border-y border-[#1F222C] bg-[#0D0E12]/70 py-3.5 backdrop-blur-sm">
        <div ref={marqueeTrackRef} className="flex w-max items-center gap-10 whitespace-nowrap will-change-transform">
          {[...MARQUEE_TOKENS, ...MARQUEE_TOKENS].map((token, idx) => (
            <div key={`${token}-${idx}`} className="flex items-center gap-10">
              <span className="font-display text-sm font-bold tracking-[0.22em] text-[#F4F1EA]/90 uppercase md:text-base">
                {token}
              </span>
              <span className="font-mono-tech text-xs text-[#FF4D00]">✦</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
