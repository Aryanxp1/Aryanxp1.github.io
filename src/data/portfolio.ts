export interface ProjectSpec {
  id: string;
  index: string;
  name: string;
  tagline: string;
  category: 'AI & Agents' | 'Econometrics & Data' | 'Systems & C++' | 'Full-Stack & Games';
  year: string;
  metrics: string[];
  summary: string;
  architectureNote: string;
  stack: string[];
  githubUrl: string;
  liveUrl?: string;
  diagramType: 'illuminati' | 'vayusutra' | 'edgemed' | 'impacttrace' | 'lockdown' | 'forge';
  accent: string;
}

export interface ArchiveBuild {
  name: string;
  category: 'AI & ML' | 'Systems' | 'Data & Econ' | 'Web & Games';
  language: string;
  summary: string;
  highlights: string[];
  githubUrl: string;
  liveUrl?: string;
}

export interface CapabilityPillar {
  id: string;
  num: string;
  title: string;
  subtitle: string;
  description: string;
  tools: { name: string; role: string }[];
}

export interface Milestone {
  date: string;
  title: string;
  org: string;
  detail: string;
  badge: string;
}

export const PROFILE = {
  name: 'Aryan Vishwakarma',
  handle: 'Aryanxp1',
  cpHandle: 'aizen_xp',
  alias: 'Aizen-x',
  role: 'AI Systems Engineer · Data Scientist · Systems Builder',
  institution: 'Madan Mohan Malaviya University of Technology (MMMUT)',
  degree: 'B.Tech in Computer Science & Engineering',
  location: 'Gorakhpur, India',
  coords: '26.7606° N, 83.3732° E',
  email: 'vishwakarmaaryan606@gmail.com',
  creed: 'Code like Senku, think like Aizen.',
  quote: 'Data is chaotic until structured; systems are fragile until bounded.',
  avatarUrl: 'https://avatars.githubusercontent.com/u/171780741?v=4',
  links: {
    github: 'https://github.com/Aryanxp1',
    linkedin: 'https://www.linkedin.com/in/aryan-vishwakarma-8973a3327/',
    leetcode: 'https://leetcode.com/u/aizen_xp/',
    x: 'https://x.com/Aryanbd0u',
    dsa: 'https://github.com/Aryanxp1/DSA-Solutions',
    codeforces: 'https://github.com/Aryanxp1/Codeforces-Solution',
  },
  telemetry: [
    { label: 'PUBLIC REPOS', value: '32+', note: 'Active across Python, C++20, Rust, TS' },
    { label: 'CHAOS SUITES', value: '12/12', note: 'Illuminati AgentBench ARS verified' },
    { label: 'EDGE TESTS', value: '77/77', note: 'EdgeMed SQLCipher + Qdrant suite' },
    { label: 'SYNTAX SIEGE', value: '02nd', note: 'Solo Aizen-x vs 3-member teams' },
  ],
};

export const FLAGSHIP_SYSTEMS: ProjectSpec[] = [
  {
    id: 'illuminati',
    index: '01',
    name: 'Illuminati',
    tagline: 'Unified Autonomous AI Agent & Reliability Observatory',
    category: 'AI & Agents',
    year: '2026',
    metrics: ['365 verified commits', '12/12 chaos suites', '4 autonomous engines', 'FastAPI + Web CLI'],
    summary:
      'An end-to-end reliability observatory for autonomous AI agents built on Maxim Bifrost and Tavily. Combines live gateway routing, fault-injection chaos arenas (AgentBench ARS), token-budget governance, and an interactive browser CLI terminal.',
    architectureNote:
      'Separates the Bifrost inference gateway from the Tavily retrieval knowledge plane, running deterministic chaos probes across upstream 503/429 outages with automatic failover scoring.',
    stack: ['Python 3.10+', 'FastAPI', 'Bifrost Gateway', 'Tavily', 'Chaos Engineering', 'Rich CLI'],
    githubUrl: 'https://github.com/Aryanxp1/illuminati',
    liveUrl: 'https://illuminati-u2kk.onrender.com/',
    diagramType: 'illuminati',
    accent: '#FF4D00',
  },
  {
    id: 'vayusutra',
    index: '02',
    name: 'VayuSutra-APIx',
    tagline: 'National Airfare Intelligence & CPI Inflation Platform',
    category: 'Econometrics & Data',
    year: '2026',
    metrics: ['SIH 2026 · SIH26056', 'MoSPI CPI 2024 spec', 'Jevons + Laspeyres', 'DGCA reconciliation'],
    summary:
      'Commissioned for Smart India Hackathon 2026 (MoSPI / NSO / RBI / DGCA workflows) to modernize aircraft-influenced retail inflation. Replaces manual 30-day counter sampling with ethical multi-channel fare ingestion, corridor volatility analytics, and policy simulation.',
    architectureNote:
      'Implements the Jevons elementary geometric mean index paired with modified Laspeyres route weighting to prevent fare-spike distortion across domestic aviation corridors.',
    stack: ['Python', 'FastAPI', 'Statsmodels', 'SciPy', 'Pandas', 'Econometrics'],
    githubUrl: 'https://github.com/Aryanxp1/VayuSutra-APIx',
    liveUrl: 'https://vayusutra-apix.onrender.com/',
    diagramType: 'vayusutra',
    accent: '#00E5A3',
  },
  {
    id: 'edgemed',
    index: '03',
    name: 'EdgeMed',
    tagline: 'Offline-First Encrypted Clinical Memory & Hybrid Search',
    category: 'AI & Agents',
    year: '2026',
    metrics: ['77 pytest passed', 'SQLCipher AES-256', 'Qdrant Edge 384-d', 'FastEmbed ONNX'],
    summary:
      'Protected memory engine across local care networks for synthetic clinical notes. Executes dense 384-dimensional semantic retrieval and lexical search completely offline with encrypted SQLCipher persistence and zero cloud telemetry.',
    architectureNote:
      'Pairs local ONNX quantized embeddings with Qdrant Edge vector indices and AES-256 SQLCipher pages so edge nodes operate without internet connectivity.',
    stack: ['Python 3.12', 'FastAPI', 'SQLCipher', 'Qdrant Edge', 'FastEmbed ONNX', 'Pytest'],
    githubUrl: 'https://github.com/Aryanxp1/edgemed',
    liveUrl: 'https://Aryanxp1.github.io/edgemed-synthetic-demo/',
    diagramType: 'edgemed',
    accent: '#FF4D00',
  },
  {
    id: 'impact-trace',
    index: '04',
    name: 'ImpactTrace',
    tagline: 'Zero-Dependency C++20 Test-Impact Analysis Engine',
    category: 'Systems & C++',
    year: '2026',
    metrics: ['C++20 core', '0 runtime deps', 'Single-file engine', 'CMake / CTest'],
    summary:
      'Conservative, compiler-evidence-driven test selection engine for large C++ repositories. Cuts CI turnaround time by omitting only tests whose build dependency graph proves zero exposure to modified translation units.',
    architectureNote:
      'Parses compile_commands.json, header dependency trees, and CTest manifests in a single-file C++20 binary—widening safely whenever build evidence is incomplete.',
    stack: ['C++20', 'CMake', 'CTest', 'AST / Dep Graph', 'GitHub Actions'],
    githubUrl: 'https://github.com/Aryanxp1/impact-trace',
    diagramType: 'impacttrace',
    accent: '#E2B714',
  },
  {
    id: 'lockdown',
    index: '05',
    name: 'Lockdown',
    tagline: 'Hardened Zero-Dependency Hackathon & Judging OS',
    category: 'Systems & C++',
    year: '2026',
    metrics: ['31 SQLite tables', '58 registered routes', '0 pip installs', '0 outbound calls'],
    summary:
      'A complete, offline-first competition operating system taking hackathons from empty boot to certified leaderboards using one Python 3.12 command and a single SQLite database—zero external packages, message queues, or CDNs.',
    architectureNote:
      'Enforces isolated judging workflows, deterministic scoring integrity, and reproducible multi-stage evaluation inside an air-gapped SQLite-backed runtime.',
    stack: ['Python 3.12', 'SQLite (31 tables)', 'Docker', 'Offline-First', 'Zero-Deps'],
    githubUrl: 'https://github.com/Aryanxp1/Lockdown',
    liveUrl: 'https://lockdown-1-3tuu.onrender.com/',
    diagramType: 'lockdown',
    accent: '#00E5A3',
  },
  {
    id: 'forge',
    index: '06',
    name: 'FORGE',
    tagline: 'Crash-Safe Local Storage & TF-IDF Search Engine',
    category: 'Systems & C++',
    year: '2026',
    metrics: ['WAL + os.fsync()', 'CRC32 checksums', 'Pure stdlib Python', 'Single .pyz artifact'],
    summary:
      'Built from scratch with Python standard library only. Persists documents through a Write-Ahead Log with fsync commit boundaries, verifies per-record CRC32 checksums, replays crashes deterministically, and executes TF-IDF ranked search.',
    architectureNote:
      'Every write lands in the append-only WAL before inverted-index mutation; on ungraceful termination, startup replay reconstructs exact durable state.',
    stack: ['Python Stdlib', 'Write-Ahead Log', 'CRC32', 'Inverted Index', 'TF-IDF'],
    githubUrl: 'https://github.com/Aryanxp1/forge',
    diagramType: 'forge',
    accent: '#FF4D00',
  },
];

export const CAPABILITY_PILLARS: CapabilityPillar[] = [
  {
    id: 'ai-agents',
    num: '01',
    title: 'AI Systems & Local Intelligence',
    subtitle: 'Autonomous agents, offline vector memory & chaos guardrails',
    description:
      'I build AI infrastructure that survives real failure modes—routing across multi-provider gateways, grounding outputs with live freshness checks, and running local SLMs & quantized ONNX embeddings without leaking data to external clouds.',
    tools: [
      { name: 'PyTorch & Scikit-Learn', role: 'Model training & inference' },
      { name: 'Ollama / Local SLMs', role: 'Air-gapped remediation' },
      { name: 'Bifrost & Tavily', role: 'Gateway failover & freshness' },
      { name: 'Qdrant Edge & FastEmbed', role: '384-d ONNX vector search' },
      { name: 'Agent Chaos Testing', role: 'Fault injection & ARS scoring' },
      { name: 'OpenTelemetry / OpenInference', role: 'Agent trace observability' },
    ],
  },
  {
    id: 'data-econ',
    num: '02',
    title: 'Data Science & Econometrics',
    subtitle: 'Statistically defensible indexing, anomaly clustering & forecasting',
    description:
      'Numbers mean nothing without methodological rigor. From MoSPI-compliant Jevons/Laspeyres inflation indices to streaming distribution-drift detection, I engineer pipelines where every metric is auditable back to raw provenance.',
    tools: [
      { name: 'Pandas, NumPy & SciPy', role: 'Vectorized transforms' },
      { name: 'Statsmodels', role: 'Econometric time-series & CPI' },
      { name: 'Jevons & Laspeyres Indices', role: 'Price index methodology' },
      { name: 'Outlier & Drift Detection', role: 'Null-burst & schema guards' },
      { name: 'TabPFN & Tabular ML', role: 'Prior-data fitted modeling' },
      { name: 'Data Trust Engines', role: 'DGCA / macro reconciliation' },
    ],
  },
  {
    id: 'systems',
    num: '03',
    title: 'Systems & Low-Level Core',
    subtitle: 'C++20, Rust, WAL durability & zero-dependency runtimes',
    description:
      'I care deeply about what happens beneath abstractions—fsync boundaries, CRC32 integrity checks, compiler dependency graphs, token-bucket rate limiters, and AES-256 encrypted SQLite storage.',
    tools: [
      { name: 'C++20 & C', role: 'Build graph & systems tooling' },
      { name: 'Rust', role: 'High-throughput CLI & safety' },
      { name: 'Python Stdlib Internals', role: 'Zero-dep engines & .pyz' },
      { name: 'SQLite & SQLCipher', role: 'WAL & AES-256 persistence' },
      { name: 'FastAPI & Docker', role: 'Hardened API runtimes' },
      { name: 'Linux & Bash', role: 'Process control & automation' },
    ],
  },
  {
    id: 'fullstack',
    num: '04',
    title: 'Interactive Web & Competitive DSA',
    subtitle: 'Kinetic interfaces, TypeScript governance & algorithmic speed',
    description:
      'From TypeScript coding-agent governance and GSAP/React interfaces to 5v5 Luau game physics and competitive programming on LeetCode & Codeforces—clean execution meets sharp UX.',
    tools: [
      { name: 'TypeScript & JavaScript', role: 'Strict typed web & agents' },
      { name: 'React, Next.js & Vite', role: 'High-FPS UI architecture' },
      { name: 'GSAP & Tailwind CSS', role: 'Scroll choreography & craft' },
      { name: 'PostgreSQL & Redis', role: 'Relational & cache layers' },
      { name: 'Luau (Roblox Studio)', role: '5v5 multiplayer game loops' },
      { name: 'DSA & CP (aizen_xp)', role: 'Graph, DP & greedy optimization' },
    ],
  },
];

export const ARCHIVE_BUILDS: ArchiveBuild[] = [
  {
    name: 'Solva',
    category: 'AI & ML',
    language: 'Python · Ollama',
    summary:
      'Local-first AI pipeline for ETL data quality—isolates the 1% anomalous records, clusters drift patterns, and drafts contract-guarded remediation via Ollama SLMs.',
    highlights: ['Anomaly clustering', 'Contract approval gates', 'Streamlit console'],
    githubUrl: 'https://github.com/Aryanxp1/Solva',
  },
  {
    name: 'ResiliX',
    category: 'Systems',
    language: 'Python 3.11+',
    summary:
      'Controlled chaos engineering utility featuring target allowlisting, token-bucket concurrency caps, global emergency killswitch, and p95/p99 recovery telemetry.',
    highlights: ['Token-bucket limiter', 'Emergency killswitch', 'Tail-latency scoring'],
    githubUrl: 'https://github.com/Aryanxp1/ResiliX',
  },
  {
    name: 'ProofBench',
    category: 'AI & ML',
    language: 'TypeScript',
    summary:
      'Deterministically governed coding agent pairing Maxim Bifrost multi-provider failover with Tavily pre-execution freshness verification and Vitest regression gates.',
    highlights: ['Bifrost real failover', 'Tavily freshness probe', '36 Vitest specs'],
    githubUrl: 'https://github.com/Aryanxp1/proofbench',
  },
  {
    name: 'Satowa',
    category: 'AI & ML',
    language: 'Python · Gemini',
    summary:
      'Evidence Intelligence for Impact built for the Cloudinary × Google Gemini Hackathon 2026—multimodal verification and media-backed analytical pipelines.',
    highlights: ['Gemini multimodal', 'Cloudinary pipeline', 'Impact verification'],
    githubUrl: 'https://github.com/Aryanxp1/Satowa',
  },
  {
    name: 'Valis',
    category: 'Systems',
    language: 'Python',
    summary:
      'Expressive, zero-dependency schema validation engine for Python built for strict runtime data contracts without heavy third-party parser overhead.',
    highlights: ['Zero dependencies', 'Composable validators', 'Type-safe contracts'],
    githubUrl: 'https://github.com/Aryanxp1/valis',
  },
  {
    name: 'Ego Strikers',
    category: 'Web & Games',
    language: 'Luau · Roblox',
    summary:
      'Competitive 5v5 anime-inspired football game engineered on Roblox using Luau—custom ball physics, ability states, and multiplayer match orchestration.',
    highlights: ['5v5 netcode', 'Anime ability state machine', 'Luau modules'],
    githubUrl: 'https://github.com/Aryanxp1/ego-strikers',
  },
  {
    name: 'TerraPFN',
    category: 'Data & Econ',
    language: 'Python · TabPFN',
    summary:
      'TabPFN-powered outdoor trail intelligence system built for the Hacktoberfest 2026 challenge—prior-data fitted tabular inference for terrain telemetry.',
    highlights: ['TabPFN inference', 'Trail classification', 'Hacktoberfest 2026'],
    githubUrl: 'https://github.com/Aryanxp1/terrapfn',
  },
  {
    name: 'Speed Demon 2026',
    category: 'Systems',
    language: 'Rust',
    summary:
      'Performance-critical Rust hackathon build engineered around raw throughput, deterministic execution, and minimal memory overhead.',
    highlights: ['Rust systems core', 'Zero-cost abstractions', 'Hackathon sprint'],
    githubUrl: 'https://github.com/Aryanxp1/speed-demon-2026',
  },
  {
    name: 'Ceer Fashion',
    category: 'Web & Games',
    language: 'Python · Web',
    summary:
      'Responsive menswear storefront crafted for a local Gorakhpur retail brand, deployed live on Vercel with fast catalog browsing.',
    highlights: ['Responsive storefront', 'Production Vercel deploy', 'Local commerce'],
    githubUrl: 'https://github.com/Aryanxp1/ceer-fashion',
    liveUrl: 'https://ceer-fashion.vercel.app',
  },
];

export const MILESTONES: Milestone[] = [
  {
    date: 'NOV 2026',
    title: 'Global AI Hackathon — Illuminati & ProofBench',
    org: 'Bifrost × Tavily Track',
    detail:
      'Shipped a 365-commit autonomous agent reliability observatory (12/12 chaos suites) and a deterministically governed TypeScript coding agent with live failover provenance.',
    badge: 'AI SYSTEMS',
  },
  {
    date: 'SEP – OCT 2026',
    title: 'Smart India Hackathon & Hacktoberfest Builds',
    org: 'VayuSutra-APIx · EdgeMed · ImpactTrace',
    detail:
      'Engineered an econometric CPI platform for MoSPI/DGCA (SIH26056), an AES-256 offline clinical vector engine (77 tests), and a zero-dependency C++20 test-impact analyzer.',
    badge: 'ECONOMETRICS & C++',
  },
  {
    date: '2025 – PRESENT',
    title: 'Ambassador — The Malaviyan Chess Society',
    org: 'MMMUT, Gorakhpur',
    detail:
      'Representing university chess culture, organizing campus tournaments, and bringing Inter-School Chess Championship discipline into algorithmic and systems design.',
    badge: 'STRATEGY & LEADERSHIP',
  },
  {
    date: 'MAR 2025',
    title: '2nd Place — Syntax Siege ’25 (Solo “Aizen-x”)',
    org: 'Coders & Developers Club (CDC), MMMUT',
    detail:
      'Competed solo against full 3-member squads in an ICPC-style algorithmic marathon, securing 2nd place overall through speed under pressure.',
    badge: 'COMPETITIVE PROGRAMMING',
  },
  {
    date: '2024 – PRESENT',
    title: 'B.Tech in Computer Science & Engineering',
    org: 'Madan Mohan Malaviya University of Technology',
    detail:
      'Building foundations in algorithms, operating systems, data engineering, and statistical modeling while shipping 30+ open repositories.',
    badge: 'MMMUT GORAKHPUR',
  },
];

export const MARQUEE_TOKENS = [
  'AI SYSTEMS ENGINEERING',
  'JEVONS + LASPEYRES CPI',
  'C++20 DEPENDENCY GRAPHS',
  'WRITE-AHEAD LOG DURABILITY',
  'SQLCIPHER AES-256',
  'CHAOS ARENA TELEMETRY',
  'COMPETITIVE DSA · AIZEN_XP',
  'LOCAL-FIRST SLMS',
];
