import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Terminal, ChevronRight } from 'lucide-react';
import { CAPABILITY_PILLARS, PROFILE } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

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
    '[WEB/GAMES] TypeScript · React · Next.js · Vite · Tailwind · GSAP · Luau (Roblox 5v5)',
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
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activePillar, setActivePillar] = useState(CAPABILITY_PILLARS[0].id);
  const [inputCmd, setInputCmd] = useState('');
  const [history, setHistory] = useState<ShellEntry[]>([
    { cmd: 'whoami', lines: COMMAND_OUTPUTS.whoami },
    { cmd: 'achievements', lines: COMMAND_OUTPUTS.achievements },
  ]);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.cap-reveal', {
        y: 36,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [reducedMotion]);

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
      ref={sectionRef}
      className="relative border-t border-[#1F222C] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        {/* Header */}
        <div className="cap-reveal mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="mb-3 flex items-center gap-3 font-mono-tech text-xs uppercase tracking-[0.22em] text-[#FF4D00]">
              <span>02 // What I Know</span>
              <span className="h-px w-10 bg-[#FF4D00]/50" />
              <span className="text-[#8E92A0]">Domain Matrix & Shell</span>
            </div>
            <h2 className="font-display text-4xl font-extrabold tracking-tight text-[#F4F1EA] sm:text-5xl md:text-6xl">
              Full-spectrum{' '}
              <span className="font-serif-editorial font-normal italic text-[#00E5A3]">
                engineering
              </span>{' '}
              depth.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#8E92A0]">
            From econometric inflation formulas and chaos-tested AI gateways down to C++20 build graphs and WAL fsync persistence.
          </p>
        </div>

        {/* Split Interactive Matrix + Live Terminal */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left 7 Cols: Interactive Domain Tabs + Tool Grid */}
          <div className="cap-reveal flex flex-col gap-6 lg:col-span-7">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {CAPABILITY_PILLARS.map((pillar) => {
                const selected = pillar.id === activePillar;
                return (
                  <button
                    key={pillar.id}
                    onClick={() => setActivePillar(pillar.id)}
                    className={`rounded-xl border p-3.5 text-left transition-all duration-200 ${
                      selected
                        ? 'border-[#FF4D00] bg-[#FF4D00]/10 text-[#F4F1EA]'
                        : 'border-[#1F222C] bg-[#0D0E12]/80 text-[#8E92A0] hover:border-[#F4F1EA]/30 hover:text-[#F4F1EA]'
                    }`}
                  >
                    <div className="font-mono-tech text-[10px] tracking-[0.18em] text-[#FF4D00]">
                      {pillar.num}
                    </div>
                    <div className="mt-1 font-display text-sm font-bold leading-snug">
                      {pillar.title.split('&')[0].trim()}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Pillar Detail Panel */}
            <div className="rounded-2xl border border-[#1F222C] bg-[#0D0E12]/90 p-6 backdrop-blur-xl md:p-8">
              <div className="flex items-center justify-between border-b border-[#1F222C] pb-4">
                <div>
                  <span className="font-mono-tech text-xs text-[#FF4D00]">
                    DOMAIN {currentPillar.num}
                  </span>
                  <h3 className="mt-1 font-display text-2xl font-extrabold text-[#F4F1EA] md:text-3xl">
                    {currentPillar.title}
                  </h3>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#8E92A0] md:text-base">
                {currentPillar.description}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {currentPillar.tools.map((tool) => (
                  <div
                    key={tool.name}
                    className="group flex items-start justify-between rounded-xl border border-[#1F222C] bg-[#060608]/85 p-3.5 transition-colors hover:border-[#FF4D00]/50"
                  >
                    <div>
                      <div className="font-mono-tech text-xs font-semibold text-[#F4F1EA] group-hover:text-[#FF4D00]">
                        {tool.name}
                      </div>
                      <div className="mt-0.5 text-xs text-[#8E92A0]">{tool.role}</div>
                    </div>
                    <ChevronRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1F222C] transition-colors group-hover:text-[#FF4D00]" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right 5 Cols: Interactive Terminal Dossier */}
          <div id="interactive-shell" className="cap-reveal lg:col-span-5">
            <div className="flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#1F222C] bg-[#08090C]/95 shadow-2xl">
              {/* Terminal Chrome */}
              <div className="flex items-center justify-between border-b border-[#1F222C] bg-[#0D0E12] px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#FF4D00]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#E2B714]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#00E5A3]" />
                  <span className="ml-2 font-mono-tech text-[11px] text-[#8E92A0]">
                    aryan@mmmut:~/dossier
                  </span>
                </div>
                <Terminal className="h-3.5 w-3.5 text-[#8E92A0]" />
              </div>

              {/* Quick Command Pills */}
              <div className="flex flex-wrap gap-1.5 border-b border-[#1F222C] bg-[#0B0C10] px-4 py-2.5">
                {['whoami', 'skills', 'achievements', 'chess', 'projects', 'contact'].map((cmd) => (
                  <button
                    key={cmd}
                    onClick={() => runCommand(cmd)}
                    className="rounded-md border border-[#1F222C] bg-[#13151B] px-2.5 py-1 font-mono-tech text-[10px] text-[#8E92A0] transition-colors hover:border-[#FF4D00] hover:text-[#F4F1EA]"
                  >
                    $ {cmd}
                  </button>
                ))}
              </div>

              {/* Terminal History */}
              <div className="flex-1 space-y-4 overflow-y-auto p-4 font-mono-tech text-xs leading-relaxed max-h-[370px]">
                {history.length === 0 && (
                  <div className="text-[#8E92A0]">
                    Buffer cleared. Type <span className="text-[#FF4D00]">help</span> or click a command pill above.
                  </div>
                )}
                {history.map((entry, i) => (
                  <div key={`${entry.cmd}-${i}`}>
                    <div className="flex items-center gap-2 text-[#00E5A3]">
                      <span>❯</span>
                      <span className="text-[#F4F1EA]">{entry.cmd}</span>
                    </div>
                    <div className="mt-1 space-y-1 pl-4 text-[#8E92A0]">
                      {entry.lines.map((line, j) => (
                        <div key={j}>{line}</div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Command Input */}
              <form
                onSubmit={handleSubmit}
                className="flex items-center gap-2 border-t border-[#1F222C] bg-[#0D0E12] px-4 py-3 font-mono-tech text-xs"
              >
                <span className="text-[#FF4D00]">❯</span>
                <input
                  type="text"
                  value={inputCmd}
                  onChange={(e) => setInputCmd(e.target.value)}
                  placeholder="Type a command (help, skills, chess)..."
                  aria-label="Interactive portfolio terminal input"
                  className="w-full bg-transparent text-[#F4F1EA] placeholder:text-[#8E92A0]/60 focus:outline-none"
                />
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
