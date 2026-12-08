import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MILESTONES } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

interface MilestonesSectionProps {
  reducedMotion: boolean;
}

export const MilestonesSection: React.FC<MilestonesSectionProps> = ({ reducedMotion }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const spineRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current || !spineRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        spineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 65%',
            end: 'bottom 70%',
            scrub: true,
          },
        }
      );

      gsap.from('.milestone-item', {
        x: -24,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 72%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="milestones"
      ref={sectionRef}
      className="relative border-t border-[#1F222C] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        <div className="mb-16 max-w-2xl">
          <div className="mb-3 flex items-center gap-3 font-mono-tech text-xs uppercase tracking-[0.22em] text-[#FF4D00]">
            <span>04 // Track Record</span>
            <span className="h-px w-10 bg-[#FF4D00]/50" />
            <span className="text-[#8E92A0]">Scroll-Drawn Timeline</span>
          </div>
          <h2 className="font-display text-4xl font-extrabold tracking-tight text-[#F4F1EA] sm:text-5xl">
            Hackathons, competitive{' '}
            <span className="font-serif-editorial font-normal italic text-[#00E5A3]">
              strategy
            </span>
            , and ship velocity.
          </h2>
        </div>

        <div className="relative pl-8 md:pl-12">
          {/* Static Track */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-2.5 top-2 w-px bg-[#1F222C] md:left-4"
          />
          {/* Scroll-Scrubbed Active Spine */}
          <div
            ref={spineRef}
            aria-hidden="true"
            className="absolute bottom-2 left-2.5 top-2 w-[2px] origin-top bg-gradient-to-b from-[#FF4D00] via-[#FF4D00] to-[#00E5A3] md:left-4"
          />

          <div className="space-y-8">
            {MILESTONES.map((m) => (
              <div
                key={m.title}
                className="milestone-item relative rounded-2xl border border-[#1F222C] bg-[#0D0E12]/90 p-6 backdrop-blur-lg transition-colors hover:border-[#FF4D00]/50 md:p-7"
              >
                {/* Node Dot */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[29px] top-8 h-3 w-3 rounded-full border-2 border-[#FF4D00] bg-[#060608] md:-left-[39px]"
                />

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[#FF4D00]">
                    {m.date}
                  </span>
                  <span className="rounded-full border border-[#1F222C] bg-[#13151B] px-3 py-1 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#00E5A3]">
                    {m.badge}
                  </span>
                </div>

                <h3 className="mt-2 font-display text-xl font-bold text-[#F4F1EA] md:text-2xl">
                  {m.title}
                </h3>
                <div className="mt-0.5 font-mono-tech text-xs text-[#8E92A0]">{m.org}</div>
                <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#8E92A0] md:text-base">
                  {m.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
