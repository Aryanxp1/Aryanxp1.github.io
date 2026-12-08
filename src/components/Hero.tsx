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
import { HeroCore3D } from './ui/HeroCore3D';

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
      'Built Illuminati (Bifrost × Tavily chaos arena, 12/12 suites) and EdgeMed (AES-256 SQLCipher + 384-d Qdrant Edge memory).',
  },
  {
    id: 'econ',
    label: 'Econometrics',
    headline: 'Statistically Defensible Price Indices',
    detail:
      'Engineered VayuSutra-APIx (SIH 2026) implementing MoSPI CPI 2024 Jevons geometric means and modified Laspeyres weighting.',
  },
  {
    id: 'sys',
    label: 'Systems & C++',
    headline: 'Zero-Dependency Engines & Durability',
    detail:
      'Built ImpactTrace (single-file C++20 CMake/CTest analyzer), FORGE (WAL + fsync + CRC32), and Lockdown (31-table offline OS).',
  },
  {
    id: 'chess',
    label: 'DSA & Chess',
    headline: 'Algorithmic Depth Under Pressure',
    detail:
      '2nd Place at Syntax Siege ’25 solo as “Aizen-x” vs 3-member teams · Ambassador, The Malaviyan Chess Society.',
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
          className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.12] pb-4 text-sm font-medium text-[#A1A1AA]"
        >
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-full bg-[#34D399]" />
            <span className="shiny-text font-semibold">
              Open to AI Systems, Quantitative Data & Systems Roles
            </span>
          </div>
          <div className="flex items-center gap-3 font-mono-tech text-xs text-[#A1A1AA]">
            <span>MMMUT GORAKHPUR</span>
            <span>·</span>
            <span className="text-[#E5C07B]">@{PROFILE.handle}</span>
          </div>
        </motion.div>

        {/* Balanced 12-Col Grid */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left 7 Cols: Bold, Big, Clean Display Typography */}
          <div className="min-w-0 lg:col-span-7">
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 10 }}
              animate={ready ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/[0.15] bg-[#0D0F14]/90 px-4 py-2 text-xs font-semibold text-[#F5F2EB]"
            >
              <span className="h-2 w-2 rounded-full bg-[#E5C07B]" />
              <DecryptedText
                text="AI Systems Engineer · Data Scientist · Systems Builder"
                className="font-mono-tech tracking-wide"
              />
            </motion.div>

            <h1 className="font-display text-[clamp(2.75rem,5.2vw,4.85rem)] font-bold leading-[1.02] tracking-[-0.03em] text-[#F5F2EB]">
              <BlurText
                text="Aryan Vishwakarma"
                delay={0.08}
                reducedMotion={reducedMotion}
              />
            </h1>

            <motion.p
              initial={reducedMotion ? false : { opacity: 0, y: 16 }}
              animate={ready ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="mt-6 max-w-2xl text-lg font-medium leading-relaxed text-[#B4B6C2] sm:text-xl"
            >
              I architect{' '}
              <span className="font-bold text-[#F5F2EB]">statistically defensible</span>{' '}
              econometric platforms, fault-tolerant AI agent observatories, and{' '}
              <span className="font-bold text-[#E5C07B]">zero-dependency</span>{' '}
              storage engines built to hold up under real pressure.
            </motion.p>

            {/* Primary Bold CTAs */}
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 16 }}
              animate={ready ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <button
                onClick={() => onNavigate('systems')}
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#F5F2EB] px-7 py-4 text-sm font-bold text-[#070709] transition-all duration-200 hover:bg-[#E5C07B]"
              >
                <span>Explore Selected Work</span>
                <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </button>

              <button
                onClick={onOpenTerminal}
                className="inline-flex items-center gap-2.5 rounded-full border border-white/[0.16] bg-[#0D0F14]/90 px-6 py-4 text-sm font-semibold text-[#F5F2EB] transition-colors hover:border-[#E5C07B]/60"
              >
                <Terminal className="h-4 w-4 text-[#E5C07B]" />
                <span>Interactive Shell</span>
              </button>

              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-3 py-2 text-sm font-semibold text-[#A1A1AA] transition-colors hover:text-[#F5F2EB]"
              >
                <Github className="h-4 w-4" />
                <span>GitHub</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </motion.div>

            {/* Uniform Key Telemetry Boxes */}
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              animate={ready ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.75, delay: 0.45 }}
              className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4"
            >
              {PROFILE.telemetry.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-white/[0.14] bg-[#0D0F14]/95 p-4"
                >
                  <div className="font-display text-3xl font-bold tracking-tight text-[#F5F2EB]">
                    {item.value}
                  </div>
                  <div className="mt-1 font-mono-tech text-xs font-semibold tracking-wider text-[#E5C07B]">
                    {item.label}
                  </div>
                  <div className="mt-1 text-xs leading-snug text-[#A1A1AA]">{item.note}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right 5 Cols: Live 3D Three.js Artifact + Clear Dossier Box */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, scale: 0.96, y: 20 }}
            animate={ready ? { opacity: 1, scale: 1, y: 0 } : undefined}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="min-w-0 lg:col-span-5"
          >
            <SpotlightCard
              withBorderBeam={!reducedMotion}
              className="p-6 md:p-7"
            >
              {/* Identity Bar */}
              <div className="flex items-center justify-between gap-4 border-b border-white/[0.1] pb-4">
                <div className="flex items-center gap-3.5">
                  <img
                    src={PROFILE.avatarUrl}
                    alt={PROFILE.name}
                    className="h-14 w-14 rounded-2xl border border-white/15 object-cover"
                  />
                  <div>
                    <div className="font-display text-lg font-bold text-[#F5F2EB]">
                      {PROFILE.name}
                    </div>
                    <div className="font-mono-tech text-xs font-medium text-[#A1A1AA]">
                      @{PROFILE.handle} · cp:{PROFILE.cpHandle}
                    </div>
                  </div>
                </div>
                <span className="rounded-full border border-[#E5C07B]/40 bg-[#E5C07B]/10 px-3 py-1 font-mono-tech text-xs font-semibold text-[#E5C07B]">
                  3D CORE
                </span>
              </div>

              {/* Interactive Three.js 3D Polyhedron + Gimbal Stage */}
              <div className="my-4 overflow-hidden rounded-xl border border-white/[0.12] bg-[#07080B]">
                <HeroCore3D reducedMotion={reducedMotion} />
                <div className="flex items-center justify-between border-t border-white/[0.08] px-4 py-2 font-mono-tech text-[11px] font-medium text-[#A1A1AA]">
                  <span>INTERACTIVE THREE.JS CORE</span>
                  <span className="text-[#E5C07B]">DRAG TO ORBIT</span>
                </div>
              </div>

              {/* Interactive Focus Switcher */}
              <div className="mb-3 flex flex-wrap gap-2">
                {ROLE_TABS.map((tab) => {
                  const active = tab.id === activeTab;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${
                        active
                          ? 'bg-[#E5C07B] text-[#070709]'
                          : 'border border-white/[0.1] bg-white/[0.04] text-[#A1A1AA] hover:text-[#F5F2EB]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <div className="rounded-xl border border-white/[0.1] bg-white/[0.03] p-4">
                <div className="font-display text-base font-bold text-[#F5F2EB]">
                  {currentTab.headline}
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-[#B4B6C2]">
                  {currentTab.detail}
                </p>
              </div>

              {/* Honors & Links */}
              <div className="mt-4 space-y-2 border-b border-white/[0.1] pb-4 text-sm font-medium text-[#B4B6C2]">
                <div className="flex items-center gap-2.5">
                  <Trophy className="h-4 w-4 shrink-0 text-[#E5C07B]" />
                  <span>2nd Place · Syntax Siege ’25 (Solo “Aizen-x”)</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Crown className="h-4 w-4 shrink-0 text-[#7DD3FC]" />
                  <span>Ambassador · The Malaviyan Chess Society</span>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between text-sm font-semibold">
                <a
                  href={PROFILE.links.leetcode}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#A1A1AA] transition-colors hover:text-[#E5C07B]"
                >
                  <Code2 className="h-4 w-4" />
                  <span>LeetCode</span>
                </a>
                <a
                  href={PROFILE.links.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#A1A1AA] transition-colors hover:text-[#F5F2EB]"
                >
                  <Github className="h-4 w-4" />
                  <span>Repositories</span>
                </a>
                <a
                  href={PROFILE.links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#F5F2EB] transition-colors hover:text-[#E5C07B]"
                >
                  <Linkedin className="h-4 w-4" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>

      {/* Scroll-Velocity Kinetic Marquee */}
      <div className="mt-14 overflow-hidden border-y border-white/[0.1] bg-[#0D0F14]/80 py-4">
        <motion.div
          ref={marqueeRef}
          style={reducedMotion ? undefined : { x: marqueeX }}
          className="flex w-max items-center gap-10 whitespace-nowrap will-change-transform"
        >
          {[...MARQUEE_TOKENS, ...MARQUEE_TOKENS].map((token, idx) => (
            <div key={`${token}-${idx}`} className="flex items-center gap-10">
              <span className="font-display text-sm font-bold tracking-[0.16em] text-[#F5F2EB]/90">
                {token}
              </span>
              <span className="text-xs text-[#E5C07B]">◆</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
