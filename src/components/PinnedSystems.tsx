import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, Layers, X, Cpu } from 'lucide-react';
import { FLAGSHIP_SYSTEMS, ProjectSpec } from '../data/portfolio';
import { SystemDiagram } from './SystemDiagram';
import { SpotlightCard } from './ui/SpotlightCard';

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
      className="relative overflow-hidden border-t border-white/[0.06] py-20 lg:flex lg:min-h-screen lg:flex-col lg:justify-center lg:py-16"
    >
      <div className="mx-auto mb-10 w-full max-w-7xl px-6 md:px-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="mb-3 flex items-center gap-3 font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#E5C07B]">
              <span>01</span>
              <span className="h-px w-8 bg-[#E5C07B]/40" />
              <span className="text-[#A1A1AA]">Selected Systems</span>
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#F5F2EB] sm:text-5xl">
              Built to stay{' '}
              <span className="font-serif-editorial font-normal italic text-[#E5C07B]">
                verifiable
              </span>{' '}
              under load.
            </h2>
          </div>

          <div className="hidden items-center gap-3 rounded-full border border-white/[0.08] bg-[#0D0E12]/80 px-4 py-2 font-mono-tech text-xs backdrop-blur-xl lg:flex">
            <span className="text-[#A1A1AA]">UNIT</span>
            <span className="font-semibold text-[#E5C07B]">
              {String(activeIndex + 1).padStart(2, '0')} / {String(FLAGSHIP_SYSTEMS.length).padStart(2, '0')}
            </span>
          </div>
        </div>
      </div>

      {/* Horizontal Scroll Track on Desktop / Grid on Mobile */}
      <div
        ref={trackRef}
        className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-6 px-6 md:grid-cols-2 md:px-10 lg:mx-0 lg:flex lg:w-max lg:max-w-none lg:flex-nowrap lg:gap-7 lg:px-12 lg:will-change-transform"
      >
        {FLAGSHIP_SYSTEMS.map((proj) => (
          <SpotlightCard
            key={proj.id}
            withBorderBeam={!reducedMotion}
            className="flex flex-col justify-between p-6 lg:w-[520px] lg:shrink-0 xl:w-[560px]"
          >
            <div className="flex h-full flex-col justify-between">
              <div>
                <div className="mb-4 flex items-center justify-between font-mono-tech text-[11px] uppercase tracking-[0.16em]">
                  <span className="text-[#A1A1AA]">
                    {proj.index} · {proj.category}
                  </span>
                  <span
                    className="rounded-full border px-2.5 py-0.5 text-[10px]"
                    style={{ borderColor: `${proj.accent}45`, color: proj.accent }}
                  >
                    {proj.year}
                  </span>
                </div>

                {/* Schematic Container */}
                <div className="mb-5 h-44 w-full overflow-hidden rounded-xl border border-white/[0.06] bg-[#070709]/90 p-2 transition-transform duration-500 group-hover:scale-[1.015]">
                  <SystemDiagram type={proj.diagramType} accent={proj.accent} />
                </div>

                <h3 className="font-display text-2xl font-bold tracking-tight text-[#F5F2EB]">
                  {proj.name}
                </h3>
                <p className="mt-1 text-xs font-medium text-[#E5C07B]">{proj.tagline}</p>

                <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">{proj.summary}</p>
              </div>

              <div className="mt-6 border-t border-white/[0.07] pt-4">
                <div className="mb-4 flex flex-wrap gap-1.5">
                  {proj.metrics.map((metric) => (
                    <span
                      key={metric}
                      className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2.5 py-1 font-mono-tech text-[10px] text-[#F5F2EB]/85"
                    >
                      {metric}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <button
                    onClick={() => setSelectedSystem(proj)}
                    className="inline-flex items-center gap-2 text-xs font-medium text-[#F5F2EB] transition-colors hover:text-[#E5C07B]"
                  >
                    <Layers className="h-3.5 w-3.5 text-[#E5C07B]" />
                    <span>Architecture</span>
                  </button>

                  <div className="flex items-center gap-2.5">
                    {proj.liveUrl && (
                      <a
                        href={proj.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 rounded-full bg-[#F5F2EB] px-3.5 py-1.5 text-[11px] font-semibold text-[#070709] transition-colors hover:bg-[#E5C07B]"
                      >
                        <span>Live</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                    <a
                      href={proj.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 rounded-full border border-white/[0.12] px-3.5 py-1.5 text-[11px] text-[#F5F2EB] transition-colors hover:border-[#E5C07B]/60"
                    >
                      <span>Source</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </SpotlightCard>
        ))}
      </div>

      {/* System Architecture Inspector Modal */}
      <AnimatePresence>
        {selectedSystem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
            onClick={() => setSelectedSystem(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.25 }}
              className="relative w-full max-w-2xl rounded-2xl border border-white/[0.1] bg-[#0D0E12] p-6 shadow-2xl md:p-8"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedSystem(null)}
                aria-label="Close inspector"
                className="absolute right-5 top-5 rounded-full border border-white/10 p-2 text-[#A1A1AA] transition-colors hover:border-[#E5C07B]/50 hover:text-[#F5F2EB]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#E5C07B]">
                {selectedSystem.index} · Architecture Breakdown
              </div>
              <h3 className="mt-2 font-display text-3xl font-bold text-[#F5F2EB]">
                {selectedSystem.name}
              </h3>
              <p className="mt-1 text-sm text-[#A1A1AA]">{selectedSystem.tagline}</p>

              <div className="my-5 h-48 rounded-xl border border-white/[0.08] bg-[#070709] p-3">
                <SystemDiagram type={selectedSystem.diagramType} accent={selectedSystem.accent} />
              </div>

              <div className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-4">
                <div className="mb-1.5 flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#7DD3FC]">
                  <Cpu className="h-3.5 w-3.5" />
                  <span>Design & Runtime Mechanics</span>
                </div>
                <p className="text-sm leading-relaxed text-[#F5F2EB]/90">
                  {selectedSystem.architectureNote}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {selectedSystem.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/[0.08] bg-[#070709] px-3 py-1 font-mono-tech text-[11px] text-[#A1A1AA]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/[0.08] pt-5">
                {selectedSystem.liveUrl && (
                  <a
                    href={selectedSystem.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#F5F2EB] px-5 py-2.5 text-xs font-semibold text-[#070709] hover:bg-[#E5C07B]"
                  >
                    <span>Open Live App</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
                <a
                  href={selectedSystem.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] px-5 py-2.5 text-xs text-[#F5F2EB] hover:border-[#E5C07B]/50"
                >
                  <span>View Repository</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
