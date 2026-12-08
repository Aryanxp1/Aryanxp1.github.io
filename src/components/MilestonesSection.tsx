import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { MILESTONES } from '../data/portfolio';
import { SpotlightCard } from './ui/SpotlightCard';

interface MilestonesSectionProps {
  reducedMotion: boolean;
}

export const MilestonesSection: React.FC<MilestonesSectionProps> = ({ reducedMotion }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 70%', 'end 75%'],
  });
  const spineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="milestones"
      ref={sectionRef}
      className="relative border-t border-[var(--border-line)] py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="mb-14 max-w-2xl">
          <div className="mb-3 flex items-center gap-3 font-mono-tech text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent-strong)]">
            <span>04</span>
            <span className="h-px w-8 bg-[#33C09E]" />
            <span className="text-[var(--text-muted)]">Track Record</span>
          </div>
          <h2 className="font-display text-4xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl">
            Hackathons, <span className="text-[var(--accent-strong)]">strategy</span> &amp; ship velocity.
          </h2>
        </div>

        <div className="relative pl-8 md:pl-12">
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-2.5 top-2 w-px bg-[var(--border-line)] md:left-4"
          />
          <motion.div
            aria-hidden="true"
            style={reducedMotion ? undefined : { scaleY: spineScale }}
            className="absolute bottom-2 left-2.5 top-2 w-[3px] origin-top bg-gradient-to-b from-[#33C09E] to-[#047857] md:left-4"
          />

          <div className="space-y-6">
            {MILESTONES.map((m, idx) => (
              <motion.div
                key={m.title}
                initial={reducedMotion ? false : { opacity: 0, x: -18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className="relative"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[29px] top-8 h-3.5 w-3.5 rounded-full border-2 border-[#33C09E] bg-[var(--bg-canvas)] md:-left-[39px]"
                />

                <SpotlightCard className="p-7 md:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="font-mono-tech text-xs font-bold tracking-[0.16em] text-[var(--accent-strong)]">
                      {m.date}
                    </span>
                    <span className="rounded-full border border-[#33C09E]/40 bg-[var(--accent-wash)] px-3.5 py-1 font-mono-tech text-xs font-bold uppercase tracking-[0.12em] text-[var(--accent-strong)]">
                      {m.badge}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-2xl font-bold text-[var(--text-primary)] md:text-3xl">
                    {m.title}
                  </h3>
                  <div className="mt-1 font-mono-tech text-sm font-semibold text-[var(--text-muted)]">{m.org}</div>
                  <p className="mt-3 max-w-3xl text-base leading-relaxed text-[var(--text-secondary)]">
                    {m.detail}
                  </p>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
