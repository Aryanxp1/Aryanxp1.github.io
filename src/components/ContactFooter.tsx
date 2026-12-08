import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Check, Copy, ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface ContactFooterProps {
  reducedMotion: boolean;
  onScrollTop: () => void;
}

export const ContactFooter: React.FC<ContactFooterProps> = ({ reducedMotion, onScrollTop }) => {
  const [copied, setCopied] = useState(false);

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
      className="relative overflow-hidden border-t border-white/[0.1] bg-[#070709]/95 pt-24 pb-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
        >
          <div className="mb-4 flex items-center gap-3 font-mono-tech text-xs font-semibold uppercase tracking-[0.2em] text-[#E5C07B]">
            <span>05</span>
            <span className="h-px w-8 bg-[#E5C07B]/50" />
            <span className="text-[#A1A1AA]">{PROFILE.location}</span>
          </div>

          <h2 className="font-display text-4xl font-bold leading-[1.04] tracking-tight text-[#F5F2EB] sm:text-5xl lg:text-6xl">
            Let&apos;s build something <span className="text-[#E5C07B]">enduring</span>.
          </h2>

          <p className="mt-5 max-w-2xl text-lg font-medium leading-relaxed text-[#B4B6C2]">
            Open to AI Systems Engineering, Quantitative Data Science, Systems/C++ tooling, and ambitious product teams.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <button
              onClick={copyEmail}
              className="inline-flex items-center gap-2.5 rounded-full bg-[#F5F2EB] px-7 py-4 text-sm font-bold text-[#070709] transition-colors hover:bg-[#E5C07B]"
            >
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              <span>{copied ? 'Email Copied' : PROFILE.email}</span>
            </button>

            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/[0.16] bg-[#0D0F14]/95 px-6 py-4 text-sm font-bold text-[#F5F2EB] transition-colors hover:border-[#E5C07B]"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="h-4 w-4 text-[#E5C07B]" />
            </a>

            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/[0.16] bg-[#0D0F14]/95 px-6 py-4 text-sm font-bold text-[#F5F2EB] transition-colors hover:border-[#E5C07B]"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-4 w-4 text-[#E5C07B]" />
            </a>

            <a
              href={PROFILE.links.leetcode}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/[0.16] bg-[#0D0F14]/95 px-6 py-4 text-sm font-bold text-[#F5F2EB] transition-colors hover:border-[#7DD3FC]"
            >
              <span>LeetCode ({PROFILE.cpHandle})</span>
              <ArrowUpRight className="h-4 w-4 text-[#7DD3FC]" />
            </a>
          </div>
        </motion.div>

        <div className="mt-20 flex flex-col items-start justify-between gap-4 border-t border-white/[0.1] pt-8 text-sm font-medium text-[#A1A1AA] sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-3">
            <span>© {new Date().getFullYear()} {PROFILE.name}</span>
            <span>·</span>
            <span className="text-[#F5F2EB]">{PROFILE.creed}</span>
          </div>

          <button
            onClick={onScrollTop}
            className="inline-flex items-center gap-2 rounded-full border border-white/[0.16] px-5 py-2.5 text-sm font-semibold text-[#F5F2EB] transition-colors hover:border-[#E5C07B] hover:text-[#E5C07B]"
          >
            <span>Back to top</span>
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>
      </div>
    </footer>
  );
};
