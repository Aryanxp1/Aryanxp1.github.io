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
      className="relative overflow-hidden border-t border-[var(--border-line)] py-20 lg:flex lg:min-h-screen lg:flex-col lg:justify-center lg:py-16"
    >
      <div className="mx-auto mb-10 w-full max-w-7xl px-6 md:px-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="mb-3 flex items-center gap-3 font-mono-tech text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent-strong)]">
              <span>01</span>
              <span className="h-px w-8 bg-[#33C09E]" />
              <span className="text-[var(--text-muted)]">Selected Systems</span>
            </div>
            <h2 className="font-display text-4xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl">
              Built to stay <span className="text-[var(--accent-strong)]">verifiable</span> under load.
            </h2>
          </div>

          <div className="hidden items-center gap-3 rounded-full border-2 border-[var(--border-line)] bg-[var(--bg-surface)] px-5 py-2.5 font-mono-tech text-sm font-bold shadow-sm lg:flex">
            <span className="text-[var(--text-muted)]">UNIT</span>
            <span className="text-[var(--accent-strong)]">
              {String(activeIndex + 1).padStart(2, '0')} / {String(FLAGSHIP_SYSTEMS.length).padStart(2, '0')}
            </span>
          </div>
        </div>
      </div>

      {/* Horizontal Scroll Track on Desktop / Grid on Mobile */}
      <div
        ref={trackRef}
        className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-6 px-6 md:grid-cols-2 md:px-10 lg:mx-0 lg:flex lg:w-max lg:max-w-none lg:flex-nowrap lg:gap-8 lg:px-12 lg:will-change-transform"
      >
        {FLAGSHIP_SYSTEMS.map((proj) => (
          <SpotlightCard
            key={proj.id}
            withBorderBeam={!reducedMotion}
            tiltEnabled={!reducedMotion}
            className="flex flex-col justify-between p-5 sm:p-7 md:p-8 lg:w-[560px] lg:shrink-0 xl:w-[600px]"
          >
            <div className="flex h-full flex-col justify-between">
              <div>
                <div className="mb-4 flex items-center justify-between font-mono-tech text-xs font-bold uppercase tracking-[0.14em]">
                  <span className="text-[var(--text-muted)]">
                    {proj.index} · {proj.category}
                  </span>
                  <span className="rounded-full border border-[#33C09E]/40 bg-[var(--accent-wash)] px-3 py-1 text-xs font-bold text-[var(--accent-strong)]">
                    {proj.year}
                  </span>
                </div>

                {/* Schematic Container */}
                <div className="mb-5 h-36 sm:h-44 w-full overflow-hidden rounded-xl border-2 border-[var(--border-line)] bg-[#090B0E] p-2.5 transition-transform duration-500 group-hover:scale-[1.015]">
                  <SystemDiagram type={proj.diagramType} accent={proj.accent} />
                </div>

                <h3 className="font-display text-2xl font-bold tracking-tight text-[var(--text-primary)] md:text-3xl">
                  {proj.name}
                </h3>
                <p className="mt-1.5 text-sm font-bold text-[var(--accent-strong)]">{proj.tagline}</p>

                <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">{proj.summary}</p>
              </div>

              <div className="mt-6 border-t border-[var(--border-line)] pt-5">
                <div className="mb-5 flex flex-wrap gap-2">
                  {proj.metrics.map((metric) => (
                    <span
                      key={metric}
                      className="rounded-lg border-2 border-[var(--border-line)] bg-[var(--bg-subtle)] px-3 py-1.5 font-mono-tech text-xs font-semibold text-[var(--text-primary)]"
                    >
                      {metric}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <button
                    onClick={() => setSelectedSystem(proj)}
                    className="inline-flex items-center gap-2 text-sm font-bold text-[var(--text-primary)] transition-colors hover:text-[var(--accent-strong)]"
                  >
                    <Layers className="h-4 w-4 text-[#33C09E]" />
                    <span>Inspect Architecture</span>
                  </button>

                  <div className="flex items-center gap-3">
                    {proj.liveUrl && (
                      <a
                        href={proj.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-[var(--btn-bg)] px-4 py-2 text-xs font-bold text-[var(--btn-text)] transition-colors hover:bg-[#33C09E] hover:text-[#090B0E]"
                      >
                        <span>Live</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    )}
                      <a
                        href={proj.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border-2 border-[var(--border-line)] px-4 py-2 text-xs font-bold text-[var(--text-primary)] transition-colors hover:border-[#33C09E]"
                      >
                      <span>Source</span>
                      <ArrowUpRight className="h-4 w-4" />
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
            className="fixed inset-0 z-[90] flex items-center justify-center bg-black/70 p-4 backdrop-blur-md"
            onClick={() => setSelectedSystem(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.25 }}
              className="relative w-full max-w-2xl rounded-2xl border-2 border-[var(--border-line)] bg-[var(--bg-surface)] p-7 shadow-2xl md:p-8"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedSystem(null)}
                aria-label="Close inspector"
                className="absolute right-5 top-5 rounded-full border border-[var(--border-line)] p-2 text-[var(--text-muted)] transition-colors hover:border-[#33C09E] hover:text-[var(--text-primary)]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="font-mono-tech text-xs font-bold uppercase tracking-[0.18em] text-[var(--accent-strong)]">
                {selectedSystem.index} · Architecture Breakdown
              </div>
              <h3 className="mt-2 font-display text-3xl font-bold text-[var(--text-primary)]">
                {selectedSystem.name}
              </h3>
              <p className="mt-1 text-base text-[var(--text-secondary)]">{selectedSystem.tagline}</p>

              <div className="my-5 h-48 rounded-xl border border-[var(--border-line)] bg-[#090B0E] p-3">
                <SystemDiagram type={selectedSystem.diagramType} accent={selectedSystem.accent} />
              </div>

              <div className="rounded-xl border border-[var(--border-line)] bg-[var(--bg-subtle)] p-5">
                <div className="mb-2 flex items-center gap-2 font-mono-tech text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent-strong)]">
                  <Cpu className="h-4 w-4" />
                  <span>Design & Runtime Mechanics</span>
                </div>
                <p className="text-base leading-relaxed text-[var(--text-primary)]">
                  {selectedSystem.architectureNote}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {selectedSystem.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-[var(--border-line)] bg-[var(--bg-subtle)] px-3.5 py-1.5 font-mono-tech text-xs font-semibold text-[var(--text-primary)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[var(--border-line)] pt-5">
                {selectedSystem.liveUrl && (
                  <a
                    href={selectedSystem.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[var(--btn-bg)] px-6 py-3 text-xs font-bold text-[var(--btn-text)] hover:bg-[#33C09E] hover:text-[#090B0E]"
                  >
                    <span>Open Live App</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
                <a
                  href={selectedSystem.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border-line)] px-6 py-3 text-xs font-bold text-[var(--text-primary)] hover:border-[#33C09E]"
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
