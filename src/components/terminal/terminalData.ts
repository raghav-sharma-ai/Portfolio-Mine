export const PROMPT = "raghav-sharma-ai@portfolio:";

export const profile = {
  avatar: "RS",
  name: "Raghav Sharma",
  title: "CS (AI & ML) Student · Quantitative Researcher · AI/ML & OSS Builder",
  email: "raghav2508sharma@gmail.com",
  github: "github.com/raghav-sharma-ai",
  linkedin: "linkedin.com/in/raghav-sharma-93288a414",
  codeforces: "codeforces.com/profile/MAVERICK.__",
  codeforcesHandle: "MAVERICK.__",
  location: "Bangalore, India",
  bio: "First-year B.Tech Computer Science & Engineering (AI & ML) undergraduate at Newton School of Technology, Bangalore. Conditional Research Consultant (Gold Level) at WorldQuant BRAIN (Global Rank #10 in ASI D1 PP), ICPC Asia West 2026 contestant, AI/ML builder, and open-source contributor.",
  interests: [
    "Mathematics",
    "Quantitative Finance & Alpha Research",
    "Artificial Intelligence & Machine Learning",
    "Competitive Programming",
    "Open Source Development",
    "Backend Development",
    "Computer Vision",
  ],
  resume: "/resume.pdf",
};

export interface Project {
  id: string;
  name: string;
  tech: string;
  desc: string;
  details: string;
  features: string[];
  link: string;
  liveLink?: string;
  status?: "Shipped" | "Active" | "Under Development" | "In Development";
  category: string;
}

export const projects: Project[] = [
  {
    id: "quantmine",
    name: "QuantMine — Multi-Region Alpha Suite",
    tech: "Python · FastExpr · Terminal Bash · WorldQuant BRAIN",
    desc: "Automated multi-region alpha mining and forensic audit pipeline for WorldQuant BRAIN.",
    details:
      "Built a region-agnostic Python automation and forensic auditing workflow for WorldQuant BRAIN to run batch alpha campaigns, track active pools, check pairwise correlations, and surface uncorrelated signals across all regions — powering 51+ active Asian equity alphas (46+ PowerPoolSelected), Gold Level, and Global Rank #10 in ASI D1 PP.",
    features: [
      "Region-agnostic batch alpha campaign orchestration and pool tracking",
      "Pairwise correlation auditing to surface uncorrelated systematic signals",
      "Supports 51+ active Asian equity alphas (46+ PowerPoolSelected)",
      "Powered Global Rank #10 in ASI D1 PP & WorldQuant Challenge Gold Level",
    ],
    link: "github.com/raghav-sharma-ai",
    status: "Active",
    category: "quant",
  },
  {
    id: "monkeylingo",
    name: "MonkeyLingo",
    tech: "Python · AI/ML · Facial ML · Audio Processing · Vercel",
    desc: "AI voice-continuity and multilingual Indian dubbing pipeline (~90% studio cost reduction).",
    details:
      "Built a multilingual Indian dubbing solution combining facial ML and acoustic modulation to preserve character voice emotion, vocal identity, and lip-cadence while cutting studio dubbing costs by ~90%.",
    features: [
      "Facial landmark emotion tracking paired with acoustic prosody transfer",
      "Preserves original character vocal identity and lip-cadence across Indian languages",
      "Modular config-driven Python ML pipeline with automated tests",
      "End-to-end web demo architecture for multilingual voice synthesis",
    ],
    link: "github.com/raghav-sharma-ai/MonkeyLingo",
    status: "Shipped",
    category: "ai-ml",
  },
  {
    id: "monkeypr",
    name: "MonkeyPR",
    tech: "TypeScript · React · Node.js · AI Agents · GitHub API",
    desc: "Autonomous AI chaos engineering and auto-healing GitHub Pull Request bot.",
    details:
      "Deliberately stress-tests repositories against simulated network and runtime failures before production does, detecting unhandled failure modes and automatically opening self-healing GitHub Pull Requests.",
    features: [
      "Full-stack TypeScript control dashboard and chaos-injection backend",
      "Automated failure detection and targeted self-healing code patch synthesis",
      "Repeatable fault-tolerance verification workflows",
      "Native GitHub API integration for automated PR creation",
    ],
    link: "github.com/raghav-sharma-ai/MonkeyPR",
    status: "Shipped",
    category: "ai-ml",
  },
  {
    id: "saarai",
    name: "SaarAI (SignNotes AI)",
    tech: "Python · TypeScript · OpenCV · MediaPipe · Speech Synthesis · HTML",
    desc: "Accessibility AI platform converting sign language into live transcripts and audible English voice.",
    details:
      "An accessibility AI platform engineered for Deaf and hard-of-hearing users that converts sign language into live text transcripts and audible English voice, alongside structured study notes and flashcards.",
    features: [
      "Real-time sign language recognition to readable English transcripts",
      "Audible English speech synthesis for two-way communication",
      "AI-generated structured study notes and flashcards",
      "Multi-surface architecture spanning web, mobile, and Python AI services",
    ],
    link: "github.com/raghav-sharma-ai/SaarAI",
    status: "Shipped",
    category: "ai-ml",
  },
  {
    id: "click",
    name: "CLICK — 2D Precision Platformer",
    tech: "Godot 4 · GDScript · Python · WebGL · GitHub Pages",
    desc: "Browser-playable 2D time-attack precision platformer with Python trajectory level verification.",
    details:
      "Built and published a browser-playable 2D time-attack precision platformer in Godot 4 during the Hack Club Hackathon, backed by Python physics and trajectory verification scripts (verify_trajectory.py) ensuring every level is mathematically solvable.",
    features: [
      "Tight-controls 2D time-attack precision platforming built in Godot 4",
      "Python trajectory verification scripts (verify_trajectory.py) guaranteeing level solvability",
      "Instant zero-install WebGL browser build deployed on GitHub Pages",
      "Automated packaging and store cover generation scripts",
    ],
    link: "github.com/raghav-sharma-ai/CLICK",
    liveLink: "raghav-sharma-ai.github.io/CLICK/",
    status: "Shipped",
    category: "systems",
  },
  {
    id: "wall-e",
    name: "Wall-E — macOS Live Wallpaper App",
    tech: "Swift 5.9+ · macOS 13+ · Apple Silicon",
    desc: "Lightweight native macOS Swift app for live video and static photo wallpapers across displays.",
    details:
      "A lightweight native macOS application built in Swift 5.9+ for setting live video and static photo wallpapers across all displays and the Lock Screen, with automatic Launch at Login and macOS System Settings synchronization.",
    features: [
      "Native Swift 5.9+ performance optimized for macOS 13+ Apple Silicon",
      "Syncs live video and static wallpapers across multi-display setups & Lock Screen",
      "Automatic Launch at Login support",
      "Seamless macOS System Settings synchronization",
    ],
    link: "github.com/raghav-sharma-ai/Wall-E",
    status: "Shipped",
    category: "systems",
  },
  {
    id: "vajrax",
    name: "VajraX RoboSoccer Bot & Wi-Fi Controller",
    tech: "Arduino C++ · ESP8266 (NodeMCU) · TB6612FNG · HTML",
    desc: "Dual-motor robotic soccer bot with custom Arduino C++ firmware and live HTML Wi-Fi controller.",
    details:
      "Engineered a dual-motor robotic soccer bot powered by an ESP8266 (NodeMCU) and TB6612FNG motor driver with custom Arduino C++ firmware hosting a live embedded HTML Wi-Fi control interface, reaching the VajraX tournament Semi-Finals.",
    features: [
      "ESP8266 (NodeMCU) microcontroller paired with TB6612FNG dual-motor driver",
      "Custom low-latency Arduino C++ firmware for responsive arena navigation",
      "Embedded live HTML Wi-Fi web controller interface",
      "Reached the VajraX RoboSoccer tournament Semi-Finals",
    ],
    link: "",
    status: "Shipped",
    category: "systems",
  },
  {
    id: "llm-pipeline",
    name: "LLM-PipeLine Explorer",
    tech: "HTML · CSS · Vanilla JavaScript",
    desc: "Zero-dependency interactive browser visualizer for LLM tokenization and embeddings.",
    details:
      "An interactive, single-file teaching web application that demonstrates the first two stages of how Large Language Models process text — tokenization and embeddings — built in pure HTML, CSS, and vanilla JavaScript.",
    features: [
      "Interactive step-by-step visualization of LLM tokenization",
      "Visual explorer for vector embeddings and semantic similarity",
      "Single-file zero-dependency architecture (no build step or API keys)",
      "Designed as an accessible educational tool for ML fundamentals",
    ],
    link: "github.com/raghav-sharma-ai/LLM-PipeLine",
    status: "Shipped",
    category: "web",
  },
  {
    id: "nuvex",
    name: "Nuvex Elevated Shopping",
    tech: "TypeScript · React · Tailwind CSS",
    desc: "Modern e-commerce web application built for the Headstart Bootcamp 2026 hackathon.",
    details:
      "A sleek e-commerce storefront prototype built with TypeScript and React during the Headstart Bootcamp 2026 hackathon, focusing on clean product discovery and responsive shopping flows.",
    features: [
      "Responsive TypeScript + React storefront UI",
      "Interactive product browsing and catalog layout",
      "Rapidly prototyped and shipped during Headstart Bootcamp 2026",
    ],
    link: "github.com/raghav-sharma-ai/nuvex-elevated-shopping",
    status: "Shipped",
    category: "web",
  },
  {
    id: "digital-detective",
    name: "The Digital Detective",
    tech: "Python · Linux Terminal · OS Fundamentals",
    desc: "Systems exploration covering OS file management, terminal operations, and data representation.",
    details:
      "An independent systems learning project investigating how computers work under the hood — covering terminal operations, operating system file/process management, and binary/text data representation.",
    features: [
      "Hands-on Linux terminal and filesystem investigation",
      "Exploration of OS file management and program execution",
      "Python utilities for binary, number, and text encoding analysis",
    ],
    link: "github.com/raghav-sharma-ai/digital-detective-8040",
    status: "Shipped",
    category: "systems",
  },
  {
    id: "alphaforge",
    name: "AlphaForge",
    tech: "Python · AI Models · NVIDIA NIM · Antigravity",
    desc: "[Under Development] AI-assisted quantitative research and alpha-mining system.",
    details:
      "An AI-assisted quantitative research and alpha-mining system currently under development, designed to help research, generate, evaluate, and iteratively improve quantitative trading signals using AI models and NVIDIA NIM.",
    features: [
      "AI-assisted hypothesis generation for quantitative trading signals",
      "Structured evaluation and iterative signal refinement pipeline",
      "Integration with Python research workflows, NVIDIA NIM, and Antigravity",
      "Status: Under active development (repository link coming soon)",
    ],
    link: "",
    status: "Under Development",
    category: "quant",
  },
  {
    id: "meeting-agent",
    name: "Meeting-to-Execution Agent",
    tech: "React Native · TypeScript · FastAPI · PostgreSQL · Redis · Celery",
    desc: "[In Development] AI-powered app converting meeting discussions into actionable execution workflows.",
    details:
      "An AI-powered application concept currently in development that converts meeting discussions into actionable tasks, owners, and structured execution workflows.",
    features: [
      "Converts unstructured meeting discussions into concrete action items",
      "Planned cross-platform mobile interface in React Native + TypeScript",
      "Planned async backend architecture with FastAPI, PostgreSQL, Redis, and Celery",
      "Status: In development (repository link coming soon)",
    ],
    link: "",
    status: "In Development",
    category: "ai-ml",
  },
];

export const skills = [
  { name: "Python", percent: 70, category: "Programming" },
  { name: "WQ BRAIN / FastExpr", percent: 72, category: "Quant Research" },
  { name: "Alpha & Data Analysis", percent: 65, category: "Quant Research" },
  { name: "Prob & Statistics", percent: 60, category: "Quant Research" },
  { name: "Git / GitHub / OSS", percent: 68, category: "Developer Tools" },
  { name: "Linux / Terminal Bash", percent: 60, category: "Developer Tools" },
  { name: "HTML", percent: 50, category: "Web Basics" },
  { name: "SQL", percent: 45, category: "Data" },
  { name: "Arduino C++ / ESP8266", percent: 45, category: "Hardware" },
  { name: "ML Fundamentals", percent: 50, category: "AI / ML" },
  { name: "OpenCV / MediaPipe", percent: 45, category: "AI / ML" },
  { name: "Godot 4 (GDScript)", percent: 45, category: "Game Dev" },
  { name: "VS Code / Antigravity", percent: 65, category: "Developer Tools" },
];

export interface Achievement {
  title: string;
  org: string;
  badge: string;
  period: string;
  highlights: string[];
}

export const achievements: Achievement[] = [
  {
    title: "WorldQuant BRAIN — Global Rank #10 (ASI D1 PP)",
    org: "WorldQuant BRAIN · Quantitative Researcher",
    badge: "GOLD LEVEL · RANK #10",
    period: "2026 — Present",
    highlights: [
      "Achieved Global Rank #10 in the ASI D1 PP competition with 51+ active Asian equity alphas (46+ PowerPoolSelected)",
      "Awarded the official WorldQuant Challenge® Gold Level Certificate (authorized by Chief Strategy Officer Nitish Maini)",
      "Promoted to Conditional Research Consultant status",
    ],
  },
  {
    title: "Open Source Contributions (@raghav-sharma-ai)",
    org: "GitHub · Python & Community Ecosystems",
    badge: "5 MERGED · 16 TOTAL PRS",
    period: "2026 — Present",
    highlights: [
      "5 Merged Pull Requests: Landed upstream PRs in agronholm/anyio (#1380), tox-dev/filelock (#767), and python-humanize/humanize (#442), plus community merges",
      "9 Active Open PRs: 5 PRs in nst-org/exercism-javascript and upstream improvements to tqdm/tqdm (#1867) and wntrblm/nox (#1198)",
      "20+ public repositories and active Hacktoberfest 2026 contributor",
    ],
  },
  {
    title: "VajraX RoboSoccer Tournament — Semi-Finalist",
    org: "VajraX Robotics",
    badge: "SEMI-FINALIST",
    period: "2026",
    highlights: [
      "Built a dual-motor robotic soccer bot using ESP8266 (NodeMCU) and TB6612FNG motor driver",
      "Wrote custom Arduino C++ firmware hosting a live HTML Wi-Fi control interface, reaching the tournament Semi-Finals",
    ],
  },
  {
    title: "ICPC Asia West Online Round 2026 & Codeforces",
    org: "ICPC Foundation (Amritapuri) · Codeforces",
    badge: "CONTESTANT · CF 812",
    period: "2026",
    highlights: [
      "Official contestant in ICPC Asia West Online Round 2026 representing the Amritapuri Region",
      "Codeforces (MAVERICK.__): Rated 812 across 4 rated contests with 60+ algorithmic problems solved in Python 3",
    ],
  },
  {
    title: "Hackathons & Developer Events",
    org: "Cashfree × Sarvam · Hack Club · Headstart · GDG Bangalore",
    badge: "4+ EVENTS",
    period: "2026",
    highlights: [
      "Cashfree × Sarvam AI Hackathon: Participated in the joint fintech & Indian AI hackathon hosted by Cashfree Payments and Sarvam AI",
      "Hack Club Hackathon: Shipped CLICK, a browser-playable Godot 4 precision platformer backed by Python level verification",
      "Headstart Bootcamp 2026 Hackathon: Built and shipped Nuvex Elevated Shopping",
      "Google DevFest 2026 (GDG Bangalore): Attended flagship Gemini AI & applied engineering tracks",
      "Hacktoberfest 2026: Contributed upstream PRs across open-source Python & JavaScript repositories",
    ],
  },
];

export const education = [
  {
    degree: "B.Tech in Computer Science & Engineering (AI & Machine Learning)",
    school: "Newton School of Technology, Bangalore, India",
    year: "2026 — 2030 (Expected) · 1st Semester",
    focus: "First-year undergraduate · AI/ML, Quantitative Alpha Research, Competitive Programming & Open Source",
  },
];

export const certifications = [
  "WorldQuant Challenge® Gold Level Certificate (Global Rank #10 in ASI D1 PP · Conditional Consultant)",
  "ICPC Asia West Online Round 2026 — Official Contestant (Amritapuri Region)",
  "Codeforces (MAVERICK.__) — Rated 812 across 4 rated contests · 60+ problems solved in Python 3",
  "VajraX RoboSoccer Tournament — Semi-Finalist (ESP8266 + Arduino C++ Wi-Fi Bot)",
  "Google DevFest 2026 (GDG Bangalore) — Gemini AI & Applied Engineering Tracks",
  "Cashfree × Sarvam AI Hackathon — Fintech & Indian AI Engineering",
  "Hack Club Hackathon — Shipped CLICK (Godot 4 2D Precision Platformer)",
  "Hacktoberfest 2026 — 5 Merged PRs, 16 Total PRs across Python & JS repositories",
];

export const experience = [
  {
    role: "Conditional Research Consultant (Gold Level)",
    company: "WorldQuant BRAIN",
    period: "2026 — Present · Remote",
    highlights: [
      "Working on quantitative research and alpha research through the WorldQuant BRAIN platform — exploring quantitative signals, financial datasets, statistical concepts, backtesting, and performance evaluation",
      "Achieved Global Rank #10 in the ASI D1 PP competition by developing and validating 51+ active Asian equity alphas (46+ PowerPoolSelected) with strong Sharpe ratio, low turnover, and pairwise decorrelation",
      "Awarded the official WorldQuant Challenge® Gold Level Certificate (authorized by Chief Strategy Officer Nitish Maini) and promoted to Conditional Consultant status",
    ],
  },
  {
    role: "Open Source Contributor (@raghav-sharma-ai)",
    company: "GitHub Open Source Ecosystem",
    period: "2026 — Present",
    highlights: [
      "5 Merged Pull Requests: Landed upstream PRs in major Python packages — agronholm/anyio (#1380), tox-dev/filelock (#767), and python-humanize/humanize (#442), along with community repository merges",
      "9 Active Open PRs: Contributed 5 pull requests to nst-org/exercism-javascript and upstream improvements to tqdm/tqdm (#1867) and wntrblm/nox (#1198)",
      "16 total PRs and 20+ public repositories spanning Python, TypeScript, Swift, GDScript, and web tools",
    ],
  },
];
