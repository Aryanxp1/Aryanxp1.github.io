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
  CheckCircle2,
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
      'Built Illuminati (Bifrost × Tavily chaos arena, 12/12 suites) and EdgeMed (AES-256 SQLCipher + 384-d Qdrant Edge memory).',
    highlights: ['365 verified commits', '12/12 chaos suites'],
  },
  {
    id: 'econ',
    label: 'Econometrics',
    headline: 'Statistically Defensible Price Indices',
    detail:
      'Engineered VayuSutra-APIx (SIH 2026) implementing MoSPI CPI 2024 Jevons geometric means and modified Laspeyres weighting.',
    highlights: ['SIH 2026 · SIH26056', 'MoSPI CPI 2024'],
  },
  {
    id: 'sys',
    label: 'Systems & C++',
    headline: 'Zero-Dependency Engines & Durability',
    detail:
      'Built ImpactTrace (single-file C++20 CMake/CTest analyzer), FORGE (WAL + fsync + CRC32), and Lockdown (31-table offline OS).',
    highlights: ['C++20 · 0 deps', 'WAL + CRC32'],
  },
  {
    id: 'chess',
    label: 'DSA & Chess',
    headline: 'Algorithmic Depth Under Pressure',
    detail:
      '2nd Place at Syntax Siege ’25 solo as “Aizen-x” vs 3-member teams · Ambassador, The Malaviyan Chess Society.',
    highlights: ['2nd Place Syntax Siege', 'LeetCode @aizen_xp'],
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
    <section id="hero" className="relative overflow-hidden pt-20 sm:pt-28 md:pt-32">
      {/* Clean Uncluttered First Viewport */}
      <div className="mx-auto flex w-full max-w-7xl flex-col justify-center px-5 pb-12 sm:px-6 lg:min-h-[calc(100vh-8rem)] md:px-10">
        {/* Subtle Top Metadata Line */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          animate={ready ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.6 }}
          className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b-2 border-[var(--border-line)] pb-4 text-sm font-semibold text-[var(--text-secondary)]"
        >
          <div className="flex items-center gap-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#33C09E]" />
            <span className="shiny-text font-bold">
              Open to AI Systems, Quantitative Data &amp; Systems Roles
            </span>
          </div>
          <div className="flex items-center gap-3 font-mono-tech text-xs text-[var(--text-muted)]">
            <span>MMMUT GORAKHPUR</span>
            <span>·</span>
            <span className="font-bold text-[var(--accent-strong)]">@{PROFILE.handle}</span>
          </div>
        </motion.div>

        {/* Clean 2-Column Hero */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left 7 Cols: Focused Title, Subtitle, CTAs */}
          <div className="min-w-0 lg:col-span-7">
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 10 }}
              animate={ready ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="mb-6 inline-flex items-center gap-2.5 rounded-full border-2 border-[var(--border-line)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-bold text-[var(--text-primary)] shadow-sm"
            >
              <span className="h-2 w-2 rounded-full bg-[#33C09E]" />
              <DecryptedText
                text="AI Systems Engineer · Data Scientist · Systems Builder"
                className="font-mono-tech tracking-wide"
              />
            </motion.div>

            <h1 className="font-display text-[clamp(2.15rem,5vw,4.65rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[var(--text-primary)]">
              <BlurText
                text="Aryan Vishwakarma"
                delay={0.08}
                reducedMotion={reducedMotion}
              />
            </h1>

            <motion.p
              initial={reducedMotion ? false : { opacity: 0, y: 16 }}
              animate={ready ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.7, delay: 0.22 }}
              className="mt-6 max-w-xl text-lg font-medium leading-relaxed text-[var(--text-secondary)] sm:text-xl"
            >
              I architect{' '}
              <span className="font-bold text-[var(--text-primary)]">statistically defensible</span>{' '}
              econometric platforms, fault-tolerant AI agent observatories, and{' '}
              <span className="font-bold text-[var(--accent-strong)]">zero-dependency</span>{' '}
              storage engines built to hold up under real pressure.
            </motion.p>

            {/* Primary CTAs */}
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 16 }}
              animate={ready ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.7, delay: 0.32 }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <button
                onClick={() => onNavigate('systems')}
                className="group inline-flex items-center gap-2.5 rounded-full border-2 border-[#047857] bg-[#33C09E] px-7 py-4 text-sm font-bold text-[#090B0E] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#6FC3A8]"
              >
                <span>Explore Selected Work</span>
                <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </button>

              <button
                onClick={onOpenTerminal}
                className="inline-flex items-center gap-2.5 rounded-full border-2 border-[var(--border-line)] bg-[var(--bg-surface)] px-6 py-4 text-sm font-bold text-[var(--text-primary)] shadow-sm transition-colors hover:border-[#33C09E]"
              >
                <Terminal className="h-4 w-4 text-[#33C09E]" />
                <span>Interactive Shell</span>
              </button>

              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-3 py-2 text-sm font-bold text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-strong)]"
              >
                <Github className="h-4 w-4" />
                <span>GitHub</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </motion.div>
          </div>

          {/* Right 5 Cols: Well-Proportioned Dossier Card */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, scale: 0.96, y: 20 }}
            animate={ready ? { opacity: 1, scale: 1, y: 0 } : undefined}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="min-w-0 lg:col-span-5"
          >
            <SpotlightCard
              withBorderBeam={!reducedMotion}
              tiltEnabled={!reducedMotion}
              className="p-6 md:p-7"
            >
              <div className="flex items-center justify-between gap-4 border-b-2 border-[var(--border-line)] pb-4">
                <div className="flex items-center gap-3.5">
                  <img
                    src={PROFILE.avatarUrl}
                    alt={PROFILE.name}
                    className="h-14 w-14 rounded-2xl border-2 border-[var(--border-line)] object-cover"
                  />
                  <div>
                    <div className="font-display text-lg font-bold text-[var(--text-primary)]">
                      {PROFILE.name}
                    </div>
                    <div className="font-mono-tech text-xs font-semibold text-[var(--text-muted)]">
                      @{PROFILE.handle} · cp:{PROFILE.cpHandle}
                    </div>
                  </div>
                </div>
                <span className="rounded-full border-2 border-[#33C09E] bg-[var(--accent-wash)] px-3 py-1 font-mono-tech text-xs font-bold text-[var(--accent-strong)]">
                  B.Tech CSE
                </span>
              </div>

              <div className="mt-4">
                <div className="mb-3 flex flex-wrap gap-2">
                  {ROLE_TABS.map((tab) => {
                    const active = tab.id === activeTab;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`rounded-xl border-2 px-3 py-1.5 text-xs font-bold transition-all ${
                          active
                            ? 'border-[#047857] bg-[#33C09E] text-[#090B0E]'
                            : 'border-[var(--border-line)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:border-[#33C09E] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>

                <div className="rounded-xl border-2 border-[var(--border-line)] bg-[var(--bg-subtle)] p-4">
                  <div className="font-display text-base font-bold text-[var(--text-primary)]">
                    {currentTab.headline}
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {currentTab.detail}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {currentTab.highlights.map((h) => (
                      <span
                        key={h}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-line)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono-tech text-xs font-semibold text-[var(--text-primary)]"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#33C09E]" />
                        {h}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-4 space-y-2 border-b-2 border-[var(--border-line)] pb-4 text-sm font-semibold text-[var(--text-secondary)]">
                <div className="flex items-center gap-2.5">
                  <Trophy className="h-4 w-4 shrink-0 text-[#33C09E]" />
                  <span>2nd Place · Syntax Siege ’25 (Solo “Aizen-x”)</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Crown className="h-4 w-4 shrink-0 text-[var(--accent-strong)]" />
                  <span>Ambassador · The Malaviyan Chess Society</span>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between text-sm font-bold">
                <a
                  href={PROFILE.links.leetcode}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-strong)]"
                >
                  <Code2 className="h-4 w-4" />
                  <span>LeetCode</span>
                </a>
                <a
                  href={PROFILE.links.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
                >
                  <Github className="h-4 w-4" />
                  <span>Repositories</span>
                </a>
                <a
                  href={PROFILE.links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-[var(--accent-strong)] transition-colors hover:underline"
                >
                  <Linkedin className="h-4 w-4" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>

      {/* Moved Below Fold ("Downside Page"): Telemetry Metrics Strip + Marquee */}
      <div className="border-t-2 border-[var(--border-line)] bg-[var(--bg-subtle)]/40 py-14">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PROFILE.telemetry.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border-2 border-[var(--border-line)] bg-[var(--bg-surface)] p-6 shadow-sm transition-colors hover:border-[#33C09E]"
              >
                <div className="font-display text-4xl font-bold tracking-tight text-[var(--text-primary)]">
                  {item.value}
                </div>
                <div className="mt-1.5 font-mono-tech text-xs font-bold tracking-wider text-[var(--accent-strong)]">
                  {item.label}
                </div>
                <div className="mt-1.5 text-sm leading-snug text-[var(--text-secondary)]">
                  {item.note}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="overflow-hidden border-y-2 border-[var(--border-line)] bg-[var(--bg-surface)] py-4">
        <motion.div
          ref={marqueeRef}
          style={reducedMotion ? undefined : { x: marqueeX }}
          className="flex w-max items-center gap-10 whitespace-nowrap will-change-transform"
        >
          {[...MARQUEE_TOKENS, ...MARQUEE_TOKENS].map((token, idx) => (
            <div key={`${token}-${idx}`} className="flex items-center gap-10">
              <span className="font-display text-sm font-bold tracking-[0.16em] text-[var(--text-primary)]">
                {token}
              </span>
              <span className="text-xs text-[#33C09E]">◆</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
