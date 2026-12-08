import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { ARCHIVE_BUILDS, ArchiveBuild } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

interface ArchiveSectionProps {
  reducedMotion: boolean;
}

const CATEGORIES: Array<'All' | ArchiveBuild['category']> = [
  'All',
  'AI & ML',
  'Systems',
  'Data & Econ',
  'Web & Games',
];

export const ArchiveSection: React.FC<ArchiveSectionProps> = ({ reducedMotion }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [filter, setFilter] = useState<'All' | ArchiveBuild['category']>('All');

  const visibleBuilds =
    filter === 'All'
      ? ARCHIVE_BUILDS
      : ARCHIVE_BUILDS.filter((b) => b.category === filter);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.archive-card', {
        y: 30,
        opacity: 0,
        duration: 0.65,
        stagger: 0.06,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const target = e.currentTarget;
    const rect = target.getBoundingClientRect();
    target.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    target.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <section
      id="archive"
      ref={sectionRef}
      className="relative border-t border-[#1F222C] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="mb-3 flex items-center gap-3 font-mono-tech text-xs uppercase tracking-[0.22em] text-[#FF4D00]">
              <span>03 // Extended Archive</span>
              <span className="h-px w-10 bg-[#FF4D00]/50" />
              <span className="text-[#8E92A0]">32+ Public Repositories</span>
            </div>
            <h2 className="font-display text-4xl font-extrabold tracking-tight text-[#F4F1EA] sm:text-5xl">
              More shipped{' '}
              <span className="font-serif-editorial font-normal italic text-[#FF4D00]">
                artifacts
              </span>
              .
            </h2>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`rounded-full border px-4 py-2 font-mono-tech text-[11px] uppercase tracking-[0.14em] transition-all ${
                    active
                      ? 'border-[#FF4D00] bg-[#FF4D00] font-bold text-[#060608]'
                      : 'border-[#1F222C] bg-[#0D0E12]/80 text-[#8E92A0] hover:border-[#F4F1EA]/40 hover:text-[#F4F1EA]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Spotlight Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleBuilds.map((item) => (
            <article
              key={item.name}
              onPointerMove={handlePointerMove}
              data-cursor="OPEN"
              className="archive-card group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#1F222C] bg-[#0D0E12]/90 p-6 transition-colors duration-300 hover:border-[#FF4D00]/60"
              style={{
                backgroundImage:
                  'radial-gradient(360px circle at var(--mx, 50%) var(--my, 50%), rgba(255, 77, 0, 0.08), transparent 65%)',
              }}
            >
              <div>
                <div className="mb-4 flex items-center justify-between font-mono-tech text-[10px] uppercase tracking-[0.16em]">
                  <span className="text-[#FF4D00]">{item.category}</span>
                  <span className="text-[#8E92A0]">{item.language}</span>
                </div>

                <h3 className="font-display text-2xl font-bold text-[#F4F1EA] transition-colors group-hover:text-[#FF4D00]">
                  {item.name}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#8E92A0]">{item.summary}</p>
              </div>

              <div className="mt-6 border-t border-[#1F222C] pt-4">
                <div className="mb-4 flex flex-wrap gap-1.5">
                  {item.highlights.map((h) => (
                    <span
                      key={h}
                      className="rounded border border-[#1F222C] bg-[#060608] px-2 py-0.5 font-mono-tech text-[10px] text-[#8E92A0]"
                    >
                      {h}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between">
                  <a
                    href={item.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono-tech text-xs uppercase tracking-[0.14em] text-[#F4F1EA] transition-colors hover:text-[#FF4D00]"
                  >
                    <span>Repository</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  {item.liveUrl && (
                    <a
                      href={item.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-mono-tech text-xs uppercase tracking-[0.14em] text-[#00E5A3] hover:underline"
                    >
                      <span>Live</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
