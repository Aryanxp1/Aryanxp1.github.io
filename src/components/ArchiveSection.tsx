import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { ARCHIVE_BUILDS, ArchiveBuild } from '../data/portfolio';
import { SpotlightCard } from './ui/SpotlightCard';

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
  const [filter, setFilter] = useState<'All' | ArchiveBuild['category']>('All');

  const visibleBuilds =
    filter === 'All'
      ? ARCHIVE_BUILDS
      : ARCHIVE_BUILDS.filter((b) => b.category === filter);

  return (
    <section
      id="archive"
      className="relative border-t border-white/[0.06] py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="mb-3 flex items-center gap-3 font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#E5C07B]">
              <span>03</span>
              <span className="h-px w-8 bg-[#E5C07B]/40" />
              <span className="text-[#A1A1AA]">32+ Public Repositories</span>
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#F5F2EB] sm:text-5xl">
              Extended{' '}
              <span className="font-serif-editorial font-normal italic text-[#E5C07B]">
                archive
              </span>
              .
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`rounded-full border px-4 py-2 text-xs font-medium transition-all ${
                    active
                      ? 'border-[#E5C07B] bg-[#E5C07B] text-[#070709]'
                      : 'border-white/[0.08] bg-[#0D0E12]/70 text-[#A1A1AA] hover:border-white/20 hover:text-[#F5F2EB]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <motion.div layout className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visibleBuilds.map((item) => (
              <motion.div
                key={item.name}
                layout={!reducedMotion}
                initial={reducedMotion ? false : { opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reducedMotion ? undefined : { opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25 }}
              >
                <SpotlightCard className="h-full p-6">
                  <div className="flex h-full flex-col justify-between">
                    <div>
                      <div className="mb-4 flex items-center justify-between font-mono-tech text-[10px] uppercase tracking-[0.14em]">
                        <span className="text-[#E5C07B]">{item.category}</span>
                        <span className="text-[#6B6B76]">{item.language}</span>
                      </div>

                      <h3 className="font-display text-xl font-bold text-[#F5F2EB] transition-colors group-hover:text-[#E5C07B]">
                        {item.name}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">{item.summary}</p>
                    </div>

                    <div className="mt-6 border-t border-white/[0.07] pt-4">
                      <div className="mb-4 flex flex-wrap gap-1.5">
                        {item.highlights.map((h) => (
                          <span
                            key={h}
                            className="rounded border border-white/[0.07] bg-white/[0.02] px-2 py-0.5 font-mono-tech text-[10px] text-[#A1A1AA]"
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
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#F5F2EB] transition-colors hover:text-[#E5C07B]"
                        >
                          <span>Repository</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                        {item.liveUrl && (
                          <a
                            href={item.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-medium text-[#7DD3FC] hover:underline"
                          >
                            <span>Live</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
