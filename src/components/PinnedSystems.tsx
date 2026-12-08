import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Layers, X, Cpu } from 'lucide-react';
import { FLAGSHIP_SYSTEMS, ProjectSpec } from '../data/portfolio';
import { SystemDiagram } from './SystemDiagram';

gsap.registerPlugin(ScrollTrigger);

interface PinnedSystemsProps {
  reducedMotion: boolean;
}

export const PinnedSystems: React.FC<PinnedSystemsProps> = ({ reducedMotion }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedSystem, setSelectedSystem] = useState<ProjectSpec | null>(null);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current || !trackRef.current) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const track = trackRef.current;
      const section = sectionRef.current;
      if (!track || !section) return;

      const getScrollAmount = () => -(track.scrollWidth - window.innerWidth + 96);

      const tween = gsap.to(track, {
        x: getScrollAmount,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${Math.max(track.scrollWidth - window.innerWidth, 1200)}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const idx = Math.min(
              FLAGSHIP_SYSTEMS.length - 1,
              Math.floor(self.progress * FLAGSHIP_SYSTEMS.length)
            );
            setActiveIndex(idx);
          },
        },
      });

      return () => {
        tween.kill();
      };
    });

    return () => mm.revert();
  }, [reducedMotion]);

  return (
    <section
      id="systems"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-[#1F222C] py-20 lg:flex lg:min-h-screen lg:flex-col lg:justify-center lg:py-16"
    >
      {/* Section Header */}
      <div className="mx-auto mb-10 w-full max-w-[1440px] px-6 md:px-12">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="mb-3 flex items-center gap-3 font-mono-tech text-xs uppercase tracking-[0.22em] text-[#FF4D00]">
              <span>01 // Flagship Systems</span>
              <span className="h-px w-10 bg-[#FF4D00]/50" />
              <span className="text-[#8E92A0]">Scroll-Locked Gallery</span>
            </div>
            <h2 className="font-display text-4xl font-extrabold tracking-tight text-[#F4F1EA] sm:text-5xl md:text-6xl">
              Engineered for{' '}
              <span className="font-serif-editorial font-normal italic text-[#FF4D00]">
                durability
              </span>
              .
            </h2>
          </div>

          <div className="hidden items-center gap-4 rounded-full border border-[#1F222C] bg-[#0D0E12]/90 px-4 py-2 font-mono-tech text-xs lg:flex">
            <span className="text-[#8E92A0]">ACTIVE UNIT</span>
            <span className="font-bold text-[#FF4D00]">
              {String(activeIndex + 1).padStart(2, '0')} / {String(FLAGSHIP_SYSTEMS.length).padStart(2, '0')}
            </span>
          </div>
        </div>
      </div>

      {/* Horizontal Track on Desktop / Grid on Mobile */}
      <div
        ref={trackRef}
        className="mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-6 px-6 md:grid-cols-2 md:px-12 lg:mx-0 lg:flex lg:max-w-none lg:w-max lg:flex-nowrap lg:gap-8 lg:px-12 lg:will-change-transform"
      >
        {FLAGSHIP_SYSTEMS.map((proj) => (
          <article
            key={proj.id}
            data-cursor="INSPECT"
            className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#1F222C] bg-[#0D0E12]/90 p-6 backdrop-blur-xl transition-colors duration-300 hover:border-[#FF4D00]/60 lg:w-[540px] lg:shrink-0 xl:w-[580px]"
          >
            {/* Top Bar */}
            <div>
              <div className="mb-4 flex items-center justify-between font-mono-tech text-[11px] uppercase tracking-[0.18em]">
                <span className="text-[#8E92A0]">
                  {proj.index} // {proj.category}
                </span>
                <span
                  className="rounded-full border px-2.5 py-0.5 text-[10px]"
                  style={{ borderColor: `${proj.accent}55`, color: proj.accent }}
                >
                  {proj.year}
                </span>
              </div>

              {/* Architectural Schematic Preview */}
              <div className="mb-5 h-44 w-full overflow-hidden rounded-xl border border-[#1F222C] bg-[#060608] p-2 transition-transform duration-500 group-hover:scale-[1.015]">
                <SystemDiagram type={proj.diagramType} accent={proj.accent} />
              </div>

              <h3 className="font-display text-2xl font-extrabold tracking-tight text-[#F4F1EA] sm:text-3xl">
                {proj.name}
              </h3>
              <p className="mt-1 font-mono-tech text-xs text-[#FF4D00]">{proj.tagline}</p>

              <p className="mt-3 text-sm leading-relaxed text-[#8E92A0]">{proj.summary}</p>
            </div>

            {/* Metrics & Links */}
            <div className="mt-6 border-t border-[#1F222C] pt-4">
              <div className="mb-4 flex flex-wrap gap-1.5">
                {proj.metrics.map((metric) => (
                  <span
                    key={metric}
                    className="rounded-md border border-[#1F222C] bg-[#13151B] px-2.5 py-1 font-mono-tech text-[10px] text-[#F4F1EA]/90"
                  >
                    {metric}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  onClick={() => setSelectedSystem(proj)}
                  className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.14em] text-[#F4F1EA] transition-colors hover:text-[#FF4D00]"
                >
                  <Layers className="h-3.5 w-3.5 text-[#FF4D00]" />
                  <span>Architecture</span>
                </button>

                <div className="flex items-center gap-3">
                  {proj.liveUrl && (
                    <a
                      href={proj.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 rounded-full bg-[#F4F1EA] px-3.5 py-1.5 font-mono-tech text-[11px] font-semibold uppercase tracking-[0.12em] text-[#060608] transition-colors hover:bg-[#FF4D00]"
                    >
                      <span>Live</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                  <a
                    href={proj.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-full border border-[#1F222C] px-3.5 py-1.5 font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#F4F1EA] transition-colors hover:border-[#FF4D00]"
                  >
                    <span>Source</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* System Architecture Inspector Modal */}
      {selectedSystem && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          onClick={() => setSelectedSystem(null)}
        >
          <div
            className="relative w-full max-w-2xl rounded-2xl border border-[#1F222C] bg-[#0D0E12] p-6 shadow-2xl md:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedSystem(null)}
              aria-label="Close inspector"
              className="absolute right-5 top-5 rounded-full border border-[#1F222C] p-2 text-[#8E92A0] transition-colors hover:border-[#FF4D00] hover:text-[#F4F1EA]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[#FF4D00]">
              {selectedSystem.index} // SYSTEM ARCHITECTURE INSPECTOR
            </div>
            <h3 className="mt-2 font-display text-3xl font-extrabold text-[#F4F1EA]">
              {selectedSystem.name}
            </h3>
            <p className="mt-1 text-sm text-[#8E92A0]">{selectedSystem.tagline}</p>

            <div className="my-5 h-48 rounded-xl border border-[#1F222C] bg-[#060608] p-3">
              <SystemDiagram type={selectedSystem.diagramType} accent={selectedSystem.accent} />
            </div>

            <div className="rounded-xl border border-[#1F222C] bg-[#13151B]/80 p-4">
              <div className="mb-1.5 flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.15em] text-[#00E5A3]">
                <Cpu className="h-3.5 w-3.5" />
                <span>Design & Runtime Mechanics</span>
              </div>
              <p className="text-sm leading-relaxed text-[#F4F1EA]/90">
                {selectedSystem.architectureNote}
              </p>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {selectedSystem.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-[#1F222C] bg-[#060608] px-3 py-1 font-mono-tech text-[11px] text-[#8E92A0]"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#1F222C] pt-5">
              {selectedSystem.liveUrl && (
                <a
                  href={selectedSystem.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#FF4D00] px-5 py-2.5 font-mono-tech text-xs font-bold uppercase tracking-[0.14em] text-[#060608]"
                >
                  <span>Open Live Deployment</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
              <a
                href={selectedSystem.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#1F222C] px-5 py-2.5 font-mono-tech text-xs uppercase tracking-[0.14em] text-[#F4F1EA] hover:border-[#FF4D00]"
              >
                <span>View GitHub Repo</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
