import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Terminal, ChevronRight } from 'lucide-react';
import { CAPABILITY_PILLARS, PROFILE } from '../data/portfolio';
import { SpotlightCard } from './ui/SpotlightCard';
import { SkillGlobe3D } from './ui/SkillGlobe3D';

interface CapabilitiesMatrixProps {
  reducedMotion: boolean;
}

interface ShellEntry {
  cmd: string;
  lines: string[];
}

const COMMAND_OUTPUTS: Record<string, string[]> = {
  whoami: [
    `${PROFILE.name} (@${PROFILE.handle})`,
    `Role: ${PROFILE.role}`,
    `University: ${PROFILE.institution}`,
    `Location: ${PROFILE.location} (${PROFILE.coords})`,
    `Creed: "${PROFILE.creed}"`,
  ],
  skills: [
    '[AI / ML]   PyTorch · Scikit-Learn · Ollama SLMs · FastEmbed ONNX · Qdrant Edge · Bifrost · Tavily',
    '[DATA/ECON] Pandas · NumPy · SciPy · Statsmodels · MoSPI CPI (Jevons + Laspeyres) · TabPFN',
    '[SYSTEMS]   C++20 · Rust · Python Stdlib (WAL/CRC32) · SQLite / SQLCipher AES-256 · FastAPI · Docker',
    '[WEB/GAMES] TypeScript · React · Three.js · Next.js · Vite · Tailwind · GSAP · Motion · Luau',
  ],
  achievements: [
    '• 2nd Place — Syntax Siege ’25 (MMMUT CDC): Competed solo as "Aizen-x" vs 3-member teams.',
    '• Ambassador — The Malaviyan Chess Society, MMMUT & Inter-School Chess Champion (Gorakhpur).',
    '• Smart India Hackathon 2026 (SIH26056): VayuSutra-APIx econometric CPI platform.',
    '• Global AI Hackathon 2026: Illuminati (365 commits, 12/12 chaos suites) & ProofBench.',
  ],
  chess: [
    'Role: Ambassador — The Malaviyan Chess Society, MMMUT Gorakhpur',
    'Title: Inter-School Chess Competition Champion (Gorakhpur)',
    'Philosophy: Calculation depth, tempo discipline, and endgame precision carry straight into systems architecture.',
  ],
  projects: [
    '01. Illuminati    -> Autonomous AI Agent & Chaos Observatory (Bifrost × Tavily)',
    '02. VayuSutra     -> National Airfare Intelligence & Jevons/Laspeyres CPI Platform',
    '03. EdgeMed       -> Offline AES-256 SQLCipher + 384-d Qdrant Clinical Memory',
    '04. ImpactTrace   -> Zero-dep C++20 Test-Impact Analyzer for CMake/CTest',
    '05. Lockdown      -> Air-gapped 31-table SQLite Hackathon OS',
    '06. FORGE         -> Pure Python WAL + CRC32 + TF-IDF Storage Engine',
  ],
  contact: [
    `Email:    ${PROFILE.email}`,
    `GitHub:   ${PROFILE.links.github}`,
    `LinkedIn: ${PROFILE.links.linkedin}`,
    `LeetCode: ${PROFILE.links.leetcode}`,
  ],
};

export const CapabilitiesMatrix: React.FC<CapabilitiesMatrixProps> = ({ reducedMotion }) => {
  const [activePillar, setActivePillar] = useState(CAPABILITY_PILLARS[0].id);
  const [inputCmd, setInputCmd] = useState('');
  const [history, setHistory] = useState<ShellEntry[]>([
    { cmd: 'whoami', lines: COMMAND_OUTPUTS.whoami },
    { cmd: 'achievements', lines: COMMAND_OUTPUTS.achievements },
  ]);

  const runCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    if (cmd === 'clear') {
      setHistory([]);
      return;
    }
    if (cmd === 'help') {
      setHistory((prev) => [
        ...prev,
        {
          cmd,
          lines: [
            'Available commands: whoami, skills, achievements, chess, projects, contact, clear',
          ],
        },
      ]);
      return;
    }
    const output = COMMAND_OUTPUTS[cmd] || [
      `command not found: ${cmd}. Try: whoami | skills | achievements | chess | projects | contact`,
    ];
    setHistory((prev) => [...prev.slice(-4), { cmd, lines: output }]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runCommand(inputCmd);
    setInputCmd('');
  };

  const currentPillar =
    CAPABILITY_PILLARS.find((p) => p.id === activePillar) || CAPABILITY_PILLARS[0];

  return (
    <section
      id="capabilities"
      className="relative border-t border-[var(--border-line)] py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
          className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div>
            <div className="mb-3 flex items-center gap-3 font-mono-tech text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent-strong)]">
              <span>02</span>
              <span className="h-px w-8 bg-[#33C09E]" />
              <span className="text-[var(--text-muted)]">Expertise, 3D Stack &amp; Shell</span>
            </div>
            <h2 className="font-display text-4xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl">
              Full-spectrum <span className="text-[var(--accent-strong)]">engineering</span> stack.
            </h2>
          </div>
          <p className="max-w-md text-base font-medium leading-relaxed text-[var(--text-secondary)]">
            Spin the 3D skill sphere or pick a domain below to inspect tools, runtimes, and live dossier telemetry.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="flex flex-col gap-5 lg:col-span-7">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {CAPABILITY_PILLARS.map((pillar) => {
                const selected = pillar.id === activePillar;
                return (
                  <button
                    key={pillar.id}
                    onClick={() => setActivePillar(pillar.id)}
                    className={`rounded-2xl border-2 p-4 text-left transition-all duration-200 ${
                      selected
                        ? 'border-[#090B0E] bg-[#33C09E] text-[#090B0E]'
                        : 'border-[var(--border-line)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[#33C09E]'
                    }`}
                  >
                    <div className={`font-mono-tech text-xs font-bold tracking-[0.14em] ${selected ? 'text-[#090B0E]' : 'text-[var(--accent-strong)]'}`}>
                      {pillar.num}
                    </div>
                    <div className="mt-1 font-display text-base font-bold leading-snug">
                      {pillar.title.split('&')[0].trim()}
                    </div>
                  </button>
                );
              })}
            </div>

            <SpotlightCard withBorderBeam={!reducedMotion} className="p-7 md:p-8">
              <div className="border-b border-[var(--border-line)] pb-4">
                <span className="font-mono-tech text-xs font-bold text-[var(--accent-strong)]">
                  DOMAIN {currentPillar.num}
                </span>
                <h3 className="mt-1 font-display text-2xl font-bold text-[var(--text-primary)] md:text-3xl">
                  {currentPillar.title}
                </h3>
              </div>

              <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
                {currentPillar.description}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {currentPillar.tools.map((tool) => (
                  <div
                    key={tool.name}
                    className="group flex items-start justify-between rounded-xl border-2 border-[var(--border-line)] bg-[var(--bg-subtle)] p-4 transition-colors hover:border-[#33C09E]"
                  >
                    <div>
                      <div className="font-display text-sm font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-strong)]">
                        {tool.name}
                      </div>
                      <div className="mt-0.5 text-sm text-[var(--text-muted)]">{tool.role}</div>
                    </div>
                    <ChevronRight className="mt-0.5 h-4 w-4 shrink-0 text-[var(--text-muted)] transition-colors group-hover:text-[#33C09E]" />
                  </div>
                ))}
              </div>
            </SpotlightCard>
          </div>

          <div className="flex flex-col gap-6 lg:col-span-5">
            <SkillGlobe3D
              activeDomain={activePillar}
              onSelectDomain={setActivePillar}
              reducedMotion={reducedMotion}
            />

            {/* Keep dark terminal window for crisp code contrast in both Light & Dark modes */}
            <div id="interactive-shell">
              <div className="overflow-hidden rounded-2xl border-2 border-[var(--border-line)] bg-[#0B0E13] text-[#F9FAFB] shadow-lg">
                <div className="flex items-center justify-between border-b border-white/10 bg-[#11151C] px-5 py-3.5">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#33C09E]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
                    <span className="ml-2 font-mono-tech text-xs font-semibold text-[#F9FAFB]">
                      aryan@mmmut:~/dossier
                    </span>
                  </div>
                  <Terminal className="h-4 w-4 text-[#33C09E]" />
                </div>

                <div className="flex flex-wrap gap-2 border-b border-white/10 bg-[#0E1218] px-4 py-3">
                  {['whoami', 'skills', 'achievements', 'chess', 'projects', 'contact'].map((cmd) => (
                    <button
                      key={cmd}
                      onClick={() => runCommand(cmd)}
                      className="rounded-lg border border-white/15 bg-white/5 px-3 py-1 font-mono-tech text-xs font-semibold text-[#D1D5DB] transition-colors hover:border-[#33C09E] hover:text-[#33C09E]"
                    >
                      $ {cmd}
                    </button>
                  ))}
                </div>

                <div className="max-h-[220px] space-y-3 overflow-y-auto p-5 font-mono-tech text-xs leading-relaxed">
                  {history.length === 0 && (
                    <div className="text-[#9CA3AF]">
                      Buffer cleared. Type <span className="text-[#33C09E]">help</span> or click a command pill.
                    </div>
                  )}
                  {history.map((entry, i) => (
                    <div key={`${entry.cmd}-${i}`}>
                      <div className="flex items-center gap-2 font-bold text-[#33C09E]">
                        <span>❯</span>
                        <span className="text-[#F9FAFB]">{entry.cmd}</span>
                      </div>
                      <div className="mt-1 space-y-1 pl-4 text-[#D1D5DB]">
                        {entry.lines.map((line, j) => (
                          <div key={j}>{line}</div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                <form
                  onSubmit={handleSubmit}
                  className="flex items-center gap-2.5 border-t border-white/10 bg-[#11151C] px-5 py-3.5 font-mono-tech text-xs"
                >
                  <span className="font-bold text-[#33C09E]">❯</span>
                  <input
                    type="text"
                    value={inputCmd}
                    onChange={(e) => setInputCmd(e.target.value)}
                    placeholder="Type a command (help, skills, chess)..."
                    aria-label="Interactive portfolio terminal input"
                    className="w-full bg-transparent text-sm text-[#F9FAFB] placeholder:text-[#6B7280] focus:outline-none"
                  />
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
