import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Check, Copy, ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

interface ContactFooterProps {
  reducedMotion: boolean;
  onScrollTop: () => void;
}

export const ContactFooter: React.FC<ContactFooterProps> = ({ reducedMotion, onScrollTop }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.contact-reveal', {
        y: 40,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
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

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <footer
      id="contact"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-[#1F222C] bg-[#060608]/90 pt-24 pb-12"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        <div className="contact-reveal mb-5 flex items-center gap-3 font-mono-tech text-xs uppercase tracking-[0.22em] text-[#FF4D00]">
          <span>05 // Direct Transmission</span>
          <span className="h-px w-10 bg-[#FF4D00]/50" />
          <span className="text-[#8E92A0]">{PROFILE.location}</span>
        </div>

        <h2 className="contact-reveal font-display text-[clamp(2.5rem,7.2vw,6.4rem)] font-extrabold leading-[0.95] tracking-[-0.03em] text-[#F4F1EA]">
          LET&apos;S BUILD
          <br />
          SOMETHING{' '}
          <span className="font-serif-editorial font-normal italic text-[#FF4D00]">
            durable
          </span>
          .
        </h2>

        <p className="contact-reveal mt-6 max-w-2xl text-base leading-relaxed text-[#8E92A0] md:text-lg">
          Open to AI Systems Engineering, Quantitative Data Science, Systems/C++ tooling, and high-stakes product engineering roles or collaborations.
        </p>

        {/* Action Row */}
        <div className="contact-reveal mt-10 flex flex-wrap items-center gap-4">
          <button
            onClick={copyEmail}
            data-cursor={copied ? 'COPIED' : 'COPY'}
            className="inline-flex items-center gap-3 rounded-full bg-[#FF4D00] px-7 py-4 font-mono-tech text-xs font-bold uppercase tracking-[0.16em] text-[#060608] transition-transform duration-200 hover:scale-[1.03]"
          >
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            <span>{copied ? 'Email Copied' : PROFILE.email}</span>
          </button>

          <a
            href={PROFILE.links.linkedin}
            target="_blank"
            rel="noreferrer"
            data-cursor="LINKEDIN"
            className="inline-flex items-center gap-2 rounded-full border border-[#1F222C] bg-[#0D0E12] px-6 py-4 font-mono-tech text-xs uppercase tracking-[0.16em] text-[#F4F1EA] transition-colors hover:border-[#FF4D00]"
          >
            <span>LinkedIn</span>
            <ArrowUpRight className="h-4 w-4 text-[#FF4D00]" />
          </a>

          <a
            href={PROFILE.links.github}
            target="_blank"
            rel="noreferrer"
            data-cursor="GITHUB"
            className="inline-flex items-center gap-2 rounded-full border border-[#1F222C] bg-[#0D0E12] px-6 py-4 font-mono-tech text-xs uppercase tracking-[0.16em] text-[#F4F1EA] transition-colors hover:border-[#FF4D00]"
          >
            <span>GitHub</span>
            <ArrowUpRight className="h-4 w-4 text-[#FF4D00]" />
          </a>

          <a
            href={PROFILE.links.leetcode}
            target="_blank"
            rel="noreferrer"
            data-cursor="LEETCODE"
            className="inline-flex items-center gap-2 rounded-full border border-[#1F222C] bg-[#0D0E12] px-6 py-4 font-mono-tech text-xs uppercase tracking-[0.16em] text-[#F4F1EA] transition-colors hover:border-[#00E5A3]"
          >
            <span>LeetCode ({PROFILE.cpHandle})</span>
            <ArrowUpRight className="h-4 w-4 text-[#00E5A3]" />
          </a>
        </div>

        {/* Bottom Metadata Bar */}
        <div className="mt-20 flex flex-col items-start justify-between gap-4 border-t border-[#1F222C] pt-8 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#8E92A0] sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-4">
            <span>© {new Date().getFullYear()} {PROFILE.name}</span>
            <span className="text-[#1F222C]">//</span>
            <span className="text-[#F4F1EA]/80">{PROFILE.creed}</span>
          </div>

          <button
            onClick={onScrollTop}
            data-cursor="TOP"
            className="inline-flex items-center gap-2 rounded-full border border-[#1F222C] px-4 py-2 text-[#F4F1EA] transition-colors hover:border-[#FF4D00] hover:text-[#FF4D00]"
          >
            <span>Return to Zenith</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
