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
      className="relative border-t border-[var(--border-line)] py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="mb-3 flex items-center gap-3 font-mono-tech text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent-strong)]">
              <span>03</span>
              <span className="h-px w-8 bg-[#33C09E]" />
              <span className="text-[var(--text-muted)]">32+ Public Repositories</span>
            </div>
            <h2 className="font-display text-4xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl">
              Extended <span className="text-[var(--accent-strong)]">archive</span>.
            </h2>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {CATEGORIES.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`rounded-full border-2 px-5 py-2.5 text-xs font-bold transition-all ${
                    active
                      ? 'border-[#047857] bg-[#33C09E] text-[#090B0E]'
                      : 'border-[var(--border-line)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[#33C09E]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <motion.div layout className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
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
                <SpotlightCard tiltEnabled={!reducedMotion} className="h-full p-7">
                  <div className="flex h-full flex-col justify-between">
                    <div>
                      <div className="mb-4 flex items-center justify-between font-mono-tech text-xs font-bold uppercase tracking-[0.12em]">
                        <span className="text-[var(--accent-strong)]">{item.category}</span>
                        <span className="text-[var(--text-muted)]">{item.language}</span>
                      </div>

                      <h3 className="font-display text-2xl font-bold text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent-strong)]">
                        {item.name}
                      </h3>
                      <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">{item.summary}</p>
                    </div>

                    <div className="mt-6 border-t border-[var(--border-line)] pt-5">
                      <div className="mb-5 flex flex-wrap gap-2">
                        {item.highlights.map((h) => (
                          <span
                            key={h}
                            className="rounded-lg border-2 border-[var(--border-line)] bg-[var(--bg-subtle)] px-3 py-1 font-mono-tech text-xs font-semibold text-[var(--text-primary)]"
                          >
                            {h}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center justify-between text-sm font-bold">
                        <a
                          href={item.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-[var(--text-primary)] transition-colors hover:text-[var(--accent-strong)]"
                        >
                          <span>Repository</span>
                          <ArrowUpRight className="h-4 w-4" />
                        </a>
                        {item.liveUrl && (
                          <a
                            href={item.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-[var(--accent-strong)] hover:underline"
                          >
                            <span>Live</span>
                            <ArrowUpRight className="h-4 w-4" />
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
