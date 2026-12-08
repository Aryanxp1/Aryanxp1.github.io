import React, { useRef, useState } from 'react';
import {
  motion,
  useScroll,
  useVelocity,
  useTransform,
  useSpring,
  useAnimationFrame,
  useMotionValue,
} from 'motion/react';
import {
  ArrowDownRight,
  ArrowUpRight,
  Terminal,
  Trophy,
  Crown,
  Github,
  Linkedin,
  Code2,
} from 'lucide-react';
import { MARQUEE_TOKENS, PROFILE } from '../data/portfolio';
import { BlurText, DecryptedText } from './ui/MotionText';
import { SpotlightCard } from './ui/SpotlightCard';

interface HeroProps {
  ready: boolean;
  reducedMotion: boolean;
  onNavigate: (id: string) => void;
  onOpenTerminal: () => void;
}

const ROLE_TABS = [
  {
    id: 'ai',
    label: 'AI Systems',
    headline: 'Autonomous Agent Reliability & Offline RAG',
    detail:
      'Built Illuminati (Bifrost × Tavily chaos arena, 12/12 suites) and EdgeMed (AES-256 SQLCipher + 384-d Qdrant Edge vector memory).',
  },
  {
    id: 'econ',
    label: 'Econometrics',
    headline: 'Statistically Defensible Price Indices',
    detail:
      'Architected VayuSutra-APIx (SIH 2026) implementing MoSPI CPI 2024 Jevons geometric means and modified Laspeyres corridor weighting.',
  },
  {
    id: 'sys',
    label: 'Systems & C++',
    headline: 'Zero-Dependency Engines & Durability',
    detail:
      'Engineered ImpactTrace (single-file C++20 CMake/CTest impact analyzer), FORGE (WAL + fsync + CRC32), and Lockdown (31-table offline OS).',
  },
  {
    id: 'chess',
    label: 'DSA & Chess',
    headline: 'Algorithmic Depth Under Pressure',
    detail:
      '2nd Place at Syntax Siege ’25 competing solo as “Aizen-x” vs 3-person teams · Ambassador, The Malaviyan Chess Society.',
  },
];

export const Hero: React.FC<HeroProps> = ({
  ready,
  reducedMotion,
  onNavigate,
  onOpenTerminal,
}) => {
  const [activeTab, setActiveTab] = useState(ROLE_TABS[0].id);
  const currentTab = ROLE_TABS.find((t) => t.id === activeTab) || ROLE_TABS[0];

  // Scroll-velocity-reactive marquee powered by Motion
  const marqueeX = useMotionValue(0);
  const marqueeRef = useRef<HTMLDivElement | null>(null);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 320 });
  const velocityFactor = useTransform(smoothVelocity, [0, 1200], [0, 4], { clamp: false });
  const dirRef = useRef(-1);

  useAnimationFrame((_, delta) => {
    if (reducedMotion || !marqueeRef.current) return;
    const v = velocityFactor.get();
    if (v < -0.1) dirRef.current = 1;
    else if (v > 0.1) dirRef.current = -1;

    const moveBy = dirRef.current * (48 + Math.min(Math.abs(v) * 65, 220)) * (delta / 1000);
    let next = marqueeX.get() + moveBy;
    const half = marqueeRef.current.scrollWidth / 2;
    if (half > 0) {
      if (next <= -half) next += half;
      if (next > 0) next -= half;
    }
    marqueeX.set(next);
  });

  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden pt-28 pb-6 md:pt-32"
    >
      <div className="mx-auto w-full max-w-7xl flex-1 px-6 md:px-10">
        {/* Top Context Ribbon */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          animate={ready ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.6 }}
          className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-4 text-xs text-[#A1A1AA]"
        >
          <div className="flex items-center gap-2.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#34D399]" />
            <span className="shiny-text font-medium">
              Open to AI Systems, Quantitative Data & Systems Roles
            </span>
          </div>
          <div className="flex items-center gap-4 font-mono-tech text-[11px] text-[#6B6B76]">
            <span>{PROFILE.institution.replace('Madan Mohan Malaviya University of Technology', 'MMMUT')}</span>
            <span className="hidden sm:inline">·</span>
            <span className="hidden sm:inline">{PROFILE.location}</span>
          </div>
        </motion.div>

        {/* Balanced 12-Col Grid — Zero Overlap */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left 7 Cols: Editorial Typography */}
          <div className="min-w-0 lg:col-span-7">
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 10 }}
              animate={ready ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/[0.1] bg-white/[0.03] px-3.5 py-1.5 text-xs text-[#A1A1AA]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#E5C07B]" />
              <DecryptedText
                text="AI Systems Engineer · Data Scientist · Systems Builder"
                className="font-mono-tech text-[11px] tracking-wide text-[#F5F2EB]/90"
              />
            </motion.div>

            <h1 className="font-display text-[clamp(2.5rem,4.7vw,4.45rem)] font-bold leading-[1.03] tracking-[-0.035em] text-[#F5F2EB]">
              <BlurText
                text="Aryan Vishwakarma"
                delay={0.08}
                reducedMotion={reducedMotion}
              />
            </h1>

            <motion.p
              initial={reducedMotion ? false : { opacity: 0, y: 16 }}
              animate={ready ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.7, delay: 0.28 }}
              className="mt-5 max-w-xl text-lg leading-relaxed text-[#A1A1AA] sm:text-xl"
            >
              I architect{' '}
              <span className="font-serif-editorial text-2xl italic text-[#F5F2EB] sm:text-[1.7rem]">
                statistically defensible
              </span>{' '}
              econometric platforms, fault-tolerant AI agent observatories, and{' '}
              <span className="font-serif-editorial text-2xl italic text-[#E5C07B] sm:text-[1.7rem]">
                zero-dependency
              </span>{' '}
              storage engines.
            </motion.p>

            {/* Primary CTAs */}
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 16 }}
              animate={ready ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.7, delay: 0.38 }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <button
                onClick={() => onNavigate('systems')}
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#F5F2EB] px-6 py-3.5 text-xs font-semibold tracking-wide text-[#070709] transition-all duration-200 hover:bg-[#E5C07B]"
              >
                <span>Explore Selected Work</span>
                <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </button>

              <button
                onClick={onOpenTerminal}
                className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.03] px-5 py-3.5 text-xs font-medium text-[#F5F2EB] transition-colors hover:border-[#E5C07B]/50 hover:bg-white/[0.06]"
              >
                <Terminal className="h-3.5 w-3.5 text-[#E5C07B]" />
                <span>Interactive Shell</span>
              </button>

              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs text-[#A1A1AA] transition-colors hover:text-[#F5F2EB]"
              >
                <Github className="h-3.5 w-3.5" />
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </motion.div>

            {/* Clean Editorial Key Figures */}
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              animate={ready ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.75, delay: 0.48 }}
              className="mt-11 grid grid-cols-2 gap-6 border-t border-white/[0.08] pt-7 sm:grid-cols-4"
            >
              {PROFILE.telemetry.map((item) => (
                <div key={item.label}>
                  <div className="font-display text-2xl font-bold tracking-tight text-[#F5F2EB] sm:text-3xl">
                    {item.value}
                  </div>
                  <div className="mt-1 font-mono-tech text-[10px] tracking-[0.14em] text-[#E5C07B]">
                    {item.label}
                  </div>
                  <div className="mt-0.5 text-xs text-[#6B6B76]">{item.note}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right 5 Cols: Interactive Spotlight Dossier Card */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, scale: 0.96, y: 20 }}
            animate={ready ? { opacity: 1, scale: 1, y: 0 } : undefined}
            transition={{ duration: 0.8, delay: 0.22 }}
            className="min-w-0 lg:col-span-5"
          >
            <SpotlightCard
              withBorderBeam={!reducedMotion}
              tiltEnabled={!reducedMotion}
              className="p-6 md:p-7"
            >
              {/* Identity Header */}
              <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] pb-5">
                <div className="flex items-center gap-3.5">
                  <img
                    src={PROFILE.avatarUrl}
                    alt={PROFILE.name}
                    className="h-14 w-14 rounded-2xl border border-white/10 object-cover"
                  />
                  <div>
                    <div className="font-display text-base font-semibold text-[#F5F2EB]">
                      {PROFILE.name}
                    </div>
                    <div className="mt-0.5 font-mono-tech text-[11px] text-[#A1A1AA]">
                      @{PROFILE.handle} · cp:{PROFILE.cpHandle}
                    </div>
                  </div>
                </div>
                <span className="rounded-full border border-[#E5C07B]/30 bg-[#E5C07B]/10 px-2.5 py-1 font-mono-tech text-[10px] text-[#E5C07B]">
                  B.Tech CSE
                </span>
              </div>

              {/* Interactive Focus Switcher */}
              <div className="mt-5">
                <div className="mb-3 flex flex-wrap gap-1.5">
                  {ROLE_TABS.map((tab) => {
                    const active = tab.id === activeTab;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`rounded-lg px-2.5 py-1 text-[11px] font-medium transition-all ${
                          active
                            ? 'bg-[#E5C07B] text-[#070709]'
                            : 'bg-white/[0.04] text-[#A1A1AA] hover:bg-white/[0.08] hover:text-[#F5F2EB]'
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>

                <div className="min-h-[118px] rounded-xl border border-white/[0.07] bg-white/[0.02] p-4">
                  <div className="text-sm font-semibold text-[#F5F2EB]">
                    {currentTab.headline}
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#A1A1AA]">
                    {currentTab.detail}
                  </p>
                </div>
              </div>

              {/* Verified Honors Strip */}
              <div className="mt-5 space-y-2.5 text-xs">
                <div className="flex items-center gap-2.5 text-[#A1A1AA]">
                  <Trophy className="h-3.5 w-3.5 shrink-0 text-[#E5C07B]" />
                  <span>2nd Place · Syntax Siege ’25 (Solo “Aizen-x”)</span>
                </div>
                <div className="flex items-center gap-2.5 text-[#A1A1AA]">
                  <Crown className="h-3.5 w-3.5 shrink-0 text-[#7DD3FC]" />
                  <span>Ambassador · The Malaviyan Chess Society</span>
                </div>
              </div>

              {/* Quick Social Bar */}
              <div className="mt-6 flex items-center justify-between border-t border-white/[0.08] pt-4 text-xs">
                <a
                  href={PROFILE.links.leetcode}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#A1A1AA] transition-colors hover:text-[#E5C07B]"
                >
                  <Code2 className="h-3.5 w-3.5" />
                  <span>LeetCode</span>
                </a>
                <a
                  href={PROFILE.links.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#A1A1AA] transition-colors hover:text-[#F5F2EB]"
                >
                  <Github className="h-3.5 w-3.5" />
                  <span>Repositories</span>
                </a>
                <a
                  href={PROFILE.links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-[#F5F2EB] transition-colors hover:text-[#E5C07B]"
                >
                  <Linkedin className="h-3.5 w-3.5" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>

      {/* Scroll-Velocity Kinetic Marquee */}
      <div className="mt-14 overflow-hidden border-y border-white/[0.06] bg-white/[0.015] py-3.5">
        <motion.div
          ref={marqueeRef}
          style={reducedMotion ? undefined : { x: marqueeX }}
          className="flex w-max items-center gap-10 whitespace-nowrap will-change-transform"
        >
          {[...MARQUEE_TOKENS, ...MARQUEE_TOKENS].map((token, idx) => (
            <div key={`${token}-${idx}`} className="flex items-center gap-10">
              <span className="font-mono-tech text-xs tracking-[0.2em] text-[#A1A1AA]">
                {token}
              </span>
              <span className="text-[10px] text-[#E5C07B]">◆</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
