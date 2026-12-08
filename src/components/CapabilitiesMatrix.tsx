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
      className="relative border-t border-white/[0.1] py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        {/* Uniform Bold Header */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
          className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div>
            <div className="mb-3 flex items-center gap-3 font-mono-tech text-xs font-semibold uppercase tracking-[0.2em] text-[#E5C07B]">
              <span>02</span>
              <span className="h-px w-8 bg-[#E5C07B]/50" />
              <span className="text-[#A1A1AA]">Expertise, 3D Stack & Shell</span>
            </div>
            <h2 className="font-display text-4xl font-bold tracking-tight text-[#F5F2EB] sm:text-5xl lg:text-6xl">
              Full-spectrum <span className="text-[#7DD3FC]">engineering</span> stack.
            </h2>
          </div>
          <p className="max-w-md text-base font-medium leading-relaxed text-[#B4B6C2]">
            Spin the 3D skill sphere or pick a domain below to inspect tools, runtimes, and live dossier telemetry.
          </p>
        </motion.div>

        {/* Top Row: Domain Matrix + 3D Interactive Skill Sphere */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left 7 Cols: Clear Domain Selector + Tool Cards */}
          <div className="flex flex-col gap-5 lg:col-span-7">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {CAPABILITY_PILLARS.map((pillar) => {
                const selected = pillar.id === activePillar;
                return (
                  <button
                    key={pillar.id}
                    onClick={() => setActivePillar(pillar.id)}
                    className={`rounded-2xl border p-4 text-left transition-all duration-200 ${
                      selected
                        ? 'border-[#E5C07B] bg-[#E5C07B]/15 text-[#F5F2EB]'
                        : 'border-white/[0.14] bg-[#0D0F14]/95 text-[#A1A1AA] hover:border-white/30 hover:text-[#F5F2EB]'
                    }`}
                  >
                    <div className="font-mono-tech text-xs font-bold tracking-[0.14em] text-[#E5C07B]">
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
              <div className="border-b border-white/[0.1] pb-4">
                <span className="font-mono-tech text-xs font-bold text-[#E5C07B]">
                  DOMAIN {currentPillar.num}
                </span>
                <h3 className="mt-1 font-display text-2xl font-bold text-[#F5F2EB] md:text-3xl">
                  {currentPillar.title}
                </h3>
              </div>

              <p className="mt-4 text-base leading-relaxed text-[#B4B6C2]">
                {currentPillar.description}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {currentPillar.tools.map((tool) => (
                  <div
                    key={tool.name}
                    className="group flex items-start justify-between rounded-xl border border-white/[0.12] bg-[#07080B] p-4 transition-colors hover:border-[#E5C07B]/60"
                  >
                    <div>
                      <div className="font-display text-sm font-bold text-[#F5F2EB] group-hover:text-[#E5C07B]">
                        {tool.name}
                      </div>
                      <div className="mt-0.5 text-sm text-[#A1A1AA]">{tool.role}</div>
                    </div>
                    <ChevronRight className="mt-0.5 h-4 w-4 shrink-0 text-white/25 transition-colors group-hover:text-[#E5C07B]" />
                  </div>
                ))}
              </div>
            </SpotlightCard>
          </div>

          {/* Right 5 Cols: 3D Interactive Skill Sphere + Live Terminal */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <SkillGlobe3D
              activeDomain={activePillar}
              onSelectDomain={setActivePillar}
              reducedMotion={reducedMotion}
            />

            <div id="interactive-shell">
              <SpotlightCard className="p-0">
                <div className="flex flex-col justify-between">
                  <div className="flex items-center justify-between border-b border-white/[0.1] bg-white/[0.03] px-5 py-3.5">
                    <div className="flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
                      <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
                      <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
                      <span className="ml-2 font-mono-tech text-xs font-semibold text-[#F5F2EB]">
                        aryan@mmmut:~/dossier
                      </span>
                    </div>
                    <Terminal className="h-4 w-4 text-[#E5C07B]" />
                  </div>

                  <div className="flex flex-wrap gap-2 border-b border-white/[0.08] bg-black/30 px-4 py-3">
                    {['whoami', 'skills', 'achievements', 'chess', 'projects', 'contact'].map((cmd) => (
                      <button
                        key={cmd}
                        onClick={() => runCommand(cmd)}
                        className="rounded-lg border border-white/[0.12] bg-white/[0.04] px-3 py-1 font-mono-tech text-xs font-semibold text-[#B4B6C2] transition-colors hover:border-[#E5C07B] hover:text-[#F5F2EB]"
                      >
                        $ {cmd}
                      </button>
                    ))}
                  </div>

                  <div className="max-h-[220px] space-y-3 overflow-y-auto p-5 font-mono-tech text-xs leading-relaxed">
                    {history.length === 0 && (
                      <div className="text-[#A1A1AA]">
                        Buffer cleared. Type <span className="text-[#E5C07B]">help</span> or click a command pill.
                      </div>
                    )}
                    {history.map((entry, i) => (
                      <div key={`${entry.cmd}-${i}`}>
                        <div className="flex items-center gap-2 font-bold text-[#E5C07B]">
                          <span>❯</span>
                          <span className="text-[#F5F2EB]">{entry.cmd}</span>
                        </div>
                        <div className="mt-1 space-y-1 pl-4 text-[#B4B6C2]">
                          {entry.lines.map((line, j) => (
                            <div key={j}>{line}</div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>

                  <form
                    onSubmit={handleSubmit}
                    className="flex items-center gap-2.5 border-t border-white/[0.1] bg-black/40 px-5 py-3.5 font-mono-tech text-xs"
                  >
                    <span className="font-bold text-[#E5C07B]">❯</span>
                    <input
                      type="text"
                      value={inputCmd}
                      onChange={(e) => setInputCmd(e.target.value)}
                      placeholder="Type a command (help, skills, chess)..."
                      aria-label="Interactive portfolio terminal input"
                      className="w-full bg-transparent text-sm text-[#F5F2EB] placeholder:text-[#6B6B76] focus:outline-none"
                    />
                  </form>
                </div>
              </SpotlightCard>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
