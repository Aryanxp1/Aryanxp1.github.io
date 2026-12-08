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
      className="relative border-t border-white/[0.06] py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="mb-14 max-w-2xl">
          <div className="mb-3 flex items-center gap-3 font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#E5C07B]">
            <span>04</span>
            <span className="h-px w-8 bg-[#E5C07B]/40" />
            <span className="text-[#A1A1AA]">Track Record</span>
          </div>
          <h2 className="font-display text-3xl font-bold tracking-tight text-[#F5F2EB] sm:text-5xl">
            Hackathons,{' '}
            <span className="font-serif-editorial font-normal italic text-[#7DD3FC]">
              competitive strategy
            </span>
            , and ship velocity.
          </h2>
        </div>

        <div className="relative pl-8 md:pl-12">
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-2.5 top-2 w-px bg-white/[0.08] md:left-4"
          />
          <motion.div
            aria-hidden="true"
            style={reducedMotion ? undefined : { scaleY: spineScale }}
            className="absolute bottom-2 left-2.5 top-2 w-[2px] origin-top bg-gradient-to-b from-[#E5C07B] to-[#7DD3FC] md:left-4"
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
                  className="absolute -left-[29px] top-7 h-3 w-3 rounded-full border-2 border-[#E5C07B] bg-[#070709] md:-left-[39px]"
                />

                <SpotlightCard className="p-6 md:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono-tech text-[11px] tracking-[0.16em] text-[#E5C07B]">
                      {m.date}
                    </span>
                    <span className="rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1 font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#7DD3FC]">
                      {m.badge}
                    </span>
                  </div>

                  <h3 className="mt-2 font-display text-xl font-bold text-[#F5F2EB]">
                    {m.title}
                  </h3>
                  <div className="mt-0.5 font-mono-tech text-xs text-[#6B6B76]">{m.org}</div>
                  <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#A1A1AA]">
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
