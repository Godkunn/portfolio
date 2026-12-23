import type { IconTone } from '../components/PremiumIcons';

export type ProjectCategory =
  | 'All'
  | 'Full-Stack'
  | 'AI & ML'
  | 'Security'
  | 'Automation & CI/CD';

export interface ProjectArchNode {
  id: string;
  label: string;
  sublabel: string;
  accent?: boolean;
}

export interface StarBreakdown {
  situation: string;
  task: string;
  action: string;
  result: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  categoryLabel: string;
  date: string;
  tone: IconTone;
  tagline: string;
  categories: Exclude<ProjectCategory, 'All'>[];
  featured?: boolean;
  repoUrl: string;
  extraUrl?: { label: string; url: string };
  metrics: { label: string; value: string }[];
  stack: string[];
  summary: string;
  star: StarBreakdown;
  architectureNote: string;
  archNodes: ProjectArchNode[];
  highlights: string[];
  interactiveLab?: 'guardrail' | 'crypto' | 'adversarial';
  statsBadge?: string;
}

export interface ArchiveRepo {
  name: string;
  description: string;
  language: string;
  updated: string;
  url: string;
}

export interface OpenSourcePR {
  repo: string;
  number: string;
  title: string;
  status: 'MERGED' | 'CLOSED' | 'EXPERIENCE';
  date: string;
  summary: string;
  tags: string[];
  url?: string;
  impact?: string;
}

export interface TopicStat {
  name: string;
  count: number;
}

export interface BadgeItem {
  platform: 'LeetCode' | 'CodeChef' | 'GitHub';
  title: string;
  meta: string;
}

export interface CredentialItem {
  title: string;
  issuer: string;
  date: string;
  metric: string;
  tone: IconTone;
  description: string;
  link?: string;
  linkLabel?: string;
}

export const PROFILE = {
  name: 'Ayush Chaudhary',
  handle: 'GodKun',
  githubUsername: 'Godkunn',
  role: 'B.Tech Student · NIT Agartala',
  institution: 'National Institute of Technology (NIT) Agartala',
  degree: 'B.Tech in Electrical Engineering',
  period: '2024 – 2028 (Expected)',
  cgpa: '8.08 / 10',
  location: 'Agartala, India',
  availability: 'Open to Internships & Collaborations',
  email: 'godayush7189@gmail.com',
  bio: 'Pre-final year B.Tech student at NIT Agartala (2024–2028). I build full-stack web and mobile apps, backend APIs, AI/ML pipelines, security tooling, and CI/CD automation — and contribute to open-source projects including AI-on-Demand and Gradio.',
  links: {
    github: 'https://github.com/Godkunn',
    linkedin: 'https://www.linkedin.com/in/ayushhchaudharyy/',
    codolio: 'https://codolio.com/profile/GODKUN',
    leetcode: 'https://leetcode.com/u/AyushKunn',
    codechef: 'https://www.codechef.com/users/godkun',
  },
};

export const HERO_METRICS = [
  {
    value: '362',
    label: 'DSA Problems Solved',
    detail: '241 LeetCode · 121 CodeChef',
  },
  {
    value: '1660',
    label: 'CodeChef 3★ Rating',
    detail: 'Starters 234 · Rank #625',
  },
  {
    value: '593',
    label: 'GitHub Contributions',
    detail: '46 Repos · 523 Commits',
  },
  {
    value: '131d',
    label: 'Max LeetCode Streak',
    detail: '226 Active Days · 11 Badges',
  },
  {
    value: '2',
    label: 'Merged OSS PRs',
    detail: 'AIoD #690 · Gradio #12605',
  },
];

export const EXPERIENCE_STAR = {
  role: 'Open Source Contributor',
  orgs: 'AI-on-Demand (AIoD) · Gradio · sktime',
  period: 'Nov 2025 – Apr 2026',
  mode: 'Remote',
  star: {
    situation:
      'AI-on-Demand lacked automated Windows CI checks, letting platform-specific test failures reach maintainers late. sktime faced cross-version estimator regressions, and Gradio had a dark-mode Textbox contrast defect.',
    task:
      'Expand cross-platform automated testing, resolve upstream regressions, enforce strict type checks across PR reviews, and stabilize time-series ML dependency trees.',
    action:
      'Built a Windows GitHub Actions CI matrix resolving Pytest 8 and SQLite/PyMySQL failures (AIOD-rest-api #690), shipped an upstream dark-mode Textbox fix (gradio #12605), pinned conflicting package versions in sktime, and audited PRs for static type safety.',
    result:
      '120+ automated tests passing across the Windows CI matrix (PR #690 merged), upstream UI bug merged into gradio-app/gradio (PR #12605), and cleaner cross-version stability preventing malformed code from reaching main branches.',
  } satisfies StarBreakdown,
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'arther-control',
    title: 'ARTHER-CONTROL',
    categoryLabel: 'Autonomous Agent',
    date: 'Aug 2026',
    tone: 'amber',
    tagline: 'Mobile-to-desktop AI execution agent with strict schema validation, action guardrails, and Cloudflare Tunnel streaming.',
    categories: ['AI & ML', 'Security', 'Automation & CI/CD'],
    featured: true,
    repoUrl: 'https://github.com/Godkunn/ARTHER-CONTROL',
    metrics: [
      { label: 'Transport', value: 'WSS / CF Tunnel' },
      { label: 'Safety Layer', value: 'Schema + Policy' },
      { label: 'Streaming', value: 'Adaptive FPS' },
    ],
    stack: ['Python', 'JavaScript', 'C#', 'LLM Tool-Calling', 'WebSockets', 'Cloudflare Tunnels', 'Pydantic'],
    summary:
      'A remote cockpit and autonomous agent orchestration platform that converts natural-language prompts from mobile devices into multi-step OS tasks while blocking malformed or unsafe commands before execution.',
    star: {
      situation:
        'Giving LLM agents direct remote-desktop execution exposes machines to prompt injection, malformed tool arguments, and destructive OS commands, while continuous screen streaming saturates bandwidth and CPU.',
      task:
        'Architect a secure mobile-to-desktop execution workflow that preserves responsiveness over remote networks while guaranteeing unsafe or invalid actions cannot execute.',
      action:
        'Implemented structured LLM tool-calling gated by Pydantic schema checks, deterministic action guardrails, and live session-state verification over a bidirectional WebSocket gateway routed through Cloudflare Tunnels with adaptive frame-rate throttling.',
      result:
        'Zero unvalidated command execution path from prompt to OS executor, responsive remote cockpit sessions over LAN/USB and tunnels, and lower CPU, GPU, and bandwidth overhead.',
    },
    architectureNote:
      'Every natural-language prompt passes through structured tool-calling, strict Pydantic schema validation, an explicit command allow/deny guardrail, and session-state checks before touching the OS executor.',
    archNodes: [
      { id: 'mobile', label: 'Mobile Client', sublabel: 'NL Prompt / Controls' },
      { id: 'tunnel', label: 'CF Tunnel + WS', sublabel: 'Adaptive Compression', accent: true },
      { id: 'schema', label: 'Guardrail Gate', sublabel: 'Schema + State Check', accent: true },
      { id: 'exec', label: 'OS Executor', sublabel: 'Sandboxed Steps' },
    ],
    highlights: [
      'Translates multi-step natural-language requests into typed tool calls with strict pre-execution schema validation.',
      'Blocks destructive or unapproved commands via deterministic action guardrails and live session-state verification.',
      'Bidirectional WebSocket gateway over Cloudflare Tunnels with adaptive frame-rate throttling.',
      'Supports local LAN/USB tethering cockpit workflows across JavaScript (86.6%), C# (9.9%), and Python modules.',
    ],
    interactiveLab: 'guardrail',
    statsBadge: 'Interactive Demo',
  },
  {
    id: 'adobe-ps-round4',
    title: 'GEO & AI-Readiness Auditor',
    categoryLabel: 'Adobe Hackathon Stage 3',
    date: 'Sep 2026',
    tone: 'amber',
    tagline: 'Enterprise Generative Engine Optimization audit marketplace compliant with agentskills.io, SSRF guard, and 512-domain benchmark.',
    categories: ['AI & ML', 'Security', 'Full-Stack', 'Automation & CI/CD'],
    featured: true,
    repoUrl: 'https://github.com/Godkunn/ADOBE-PS-Round4',
    extraUrl: { label: 'agentskills.io Spec', url: 'https://agentskills.io' },
    metrics: [
      { label: 'Hermetic Tests', value: '98 Passing' },
      { label: 'Benchmark', value: '512 Domains' },
      { label: 'Recognition', value: 'Adobe Stage 3' },
    ],
    stack: ['Python', 'agentskills.io', 'SSRF Guard', 'Schema Markup', 'GEO Scoring', 'LLM-SEO', 'Pytest'],
    summary:
      'Built for Adobe Hackathon 2026 (advanced to Stage 3 as the sole team from NIT Agartala). Evaluates brand AI-readiness, schema markup, and crawler access under strict security isolation.',
    star: {
      situation:
        'Enterprise brands lack standardized, security-hardened audits to measure visibility across LLM-driven search engines, and URL-fetching auditors are prime targets for SSRF exploitation.',
      task:
        'Build an agentskills.io-compliant audit marketplace capable of scoring structured markup and crawler readiness reproducibly at scale without exposing internal network targets.',
      action:
        'Engineered a 4-pillar GEO scoring engine wrapped in an explicit SSRF guard blocking private/loopback ranges, backed by 98 hermetic test cases and a 512-domain empirical benchmark suite.',
      result:
        'Qualified as the sole team from NIT Agartala to reach Stage 3 of Adobe Hackathon 2026 with 98 passing hermetic tests and reproducible scoring across 512 benchmarked domains.',
    },
    architectureNote:
      'Four-pillar scoring pipeline wraps outbound URL inspection inside an explicit SSRF guard, runs hermetic test fixtures against edge cases, and produces standardized audit scorecards.',
    archNodes: [
      { id: 'url', label: 'Target Domain', sublabel: 'Audit Request' },
      { id: 'ssrf', label: 'SSRF Guard', sublabel: 'IP / Scheme Filter', accent: true },
      { id: 'pillars', label: '4-Pillar Engine', sublabel: 'Schema & Crawl Score' },
      { id: 'bench', label: 'Report + Spec', sublabel: 'agentskills.io Output', accent: true },
    ],
    highlights: [
      '4-pillar Generative Engine Optimization scoring engine aligned with the agentskills.io specification.',
      'Dedicated SSRF guard prevents requests to private, loopback, or restricted metadata ranges.',
      'Validated by 98 hermetic tests and backed by a 512-domain empirical benchmark suite.',
      'Advanced to Stage 3 of Adobe Hackathon 2026 as the sole qualifying team from NIT Agartala.',
    ],
    statsBadge: 'National Stage 3',
  },
  {
    id: 'secure-vault',
    title: 'SecureVault',
    categoryLabel: 'Cryptography & Storage',
    date: 'Jul 2025',
    tone: 'emerald',
    tagline: 'Authenticated encrypted file-storage system using AES-256 (EAX mode), PBKDF2 derivation, and zero plaintext on disk.',
    categories: ['Security', 'Full-Stack'],
    repoUrl: 'https://github.com/Godkunn/SecureVault',
    metrics: [
      { label: 'Cipher', value: 'AES-256 EAX' },
      { label: 'KDF', value: 'PBKDF2 + Salt' },
      { label: 'Disk Exposure', value: '0 Plaintext' },
    ],
    stack: ['Python', 'Flask', 'SQLite', 'Cryptography', 'AES-256 EAX', 'PBKDF2', 'Session Auth'],
    summary:
      'An encrypted file-storage web application guaranteeing confidentiality and tamper detection at rest without ever writing plaintext user files to disk.',
    star: {
      situation:
        'Standard file-upload backends often store sensitive files in plaintext or use unauthenticated encryption, leaving vaults exposed to disk compromise and silent byte tampering.',
      task:
        'Design a secure multi-user vault that enforces strong encryption at rest, brute-force resistance, per-user isolation, and cryptographic tamper detection.',
      action:
        'Implemented AES-256 (EAX mode) authenticated encryption, salted PBKDF2 key derivation to isolate user keys, and a normalized SQLite schema for auth tokens, active sessions, and encrypted metadata.',
      result:
        'Zero plaintext files ever touch disk; any tampered ciphertext fails tag verification prior to decryption, with strict per-user vault access isolation.',
    },
    architectureNote:
      'Per-user cryptographic isolation via salted PBKDF2 key derivation, AES-256 EAX authenticated encryption with verification tags, and normalized SQLite metadata tracking active session states.',
    archNodes: [
      { id: 'upload', label: 'User File + Pass', sublabel: 'Browser / Form' },
      { id: 'kdf', label: 'PBKDF2 KDF', sublabel: 'Salted Key Derivation', accent: true },
      { id: 'aes', label: 'AES-256 EAX', sublabel: 'Ciphertext + Auth Tag', accent: true },
      { id: 'sqlite', label: 'Vault Storage', sublabel: 'Isolated Metadata' },
    ],
    highlights: [
      'AES-256 in EAX mode provides authenticated encryption and immediate tamper detection.',
      'PBKDF2 key derivation with per-user salted password hashing mitigates brute-force attacks.',
      'Normalized SQLite schema manages auth tokens, active session states, and encrypted metadata.',
    ],
    interactiveLab: 'crypto',
    statsBadge: 'Live Crypto Lab',
  },
  {
    id: 'campus-fix',
    title: 'CampusFix',
    categoryLabel: 'Realtime Full-Stack',
    date: 'Jan 2026',
    tone: 'neutral',
    tagline: 'Fault-tolerant campus issue triage platform sustaining sub-100ms p95 API latency with Capacitor Android builds.',
    categories: ['Full-Stack', 'Automation & CI/CD'],
    repoUrl: 'https://github.com/Godkunn/CampusFIX',
    metrics: [
      { label: 'API Latency', value: '<100ms p95' },
      { label: 'Query Drop', value: '-40% Time' },
      { label: 'Mobile App', value: 'Android APK' },
    ],
    stack: ['FastAPI', 'PostgreSQL', 'React', 'Capacitor', 'JWT Auth', 'AsyncIO', 'Connection Pooling'],
    summary:
      'Full-stack real-time triage and matching platform built for campus operations, pairing JWT-secured FastAPI services, pooled PostgreSQL connections, and a Capacitor Android client.',
    star: {
      situation:
        'Campus maintenance reporting depended on fragmented manual channels, creating duplicate tickets, slow lookup speeds, and poor mobile reporting access.',
      task:
        'Deliver a fault-tolerant backend and cross-platform web/mobile workflow capable of low-latency triage, auditable status tracking, and reliable concurrent ingestion.',
      action:
        'Built FastAPI async endpoints with JWT auth, connection pooling, and structured request audit logging; engineered an async ingestion pipeline backed by composite PostgreSQL indexes and packaged a Capacitor Android APK.',
      result:
        'Sustained sub-100ms p95 API response latency, cut database query latency by 40% using composite indexes, and shipped installable web + Android builds.',
    },
    architectureNote:
      'Asynchronous ingestion and routing pipeline backed by composite PostgreSQL indexes, connection pooling, and structured request audit logging for reliable SLA status tracking.',
    archNodes: [
      { id: 'client', label: 'React + Android', sublabel: 'Capacitor App' },
      { id: 'api', label: 'FastAPI Gateway', sublabel: 'JWT + Audit Log', accent: true },
      { id: 'queue', label: 'Async Pipeline', sublabel: 'Triage & Routing' },
      { id: 'pg', label: 'PostgreSQL Pool', sublabel: 'Composite Indexes', accent: true },
    ],
    highlights: [
      'Sustained sub-100ms p95 API latency via FastAPI async handlers, connection pooling, and audit logging.',
      'Composite PostgreSQL indexes cut database query latency by 40% across filtering and status views.',
      'Packaged into an installable Android APK alongside the responsive React frontend.',
    ],
  },
  {
    id: 'neuroscan-ai-security',
    title: 'NeuroScan AI Security',
    categoryLabel: 'Adversarial ML',
    date: 'Dec 2025',
    tone: 'neutral',
    tagline: 'Compressed a 94%-accurate brain tumor detector by 73% for edge phones, then exposed its ε = 0.05 adversarial flaw.',
    categories: ['Security', 'AI & ML'],
    repoUrl: 'https://github.com/Godkunn/NeuroScan-AI-Security',
    metrics: [
      { label: 'Accuracy', value: '94%' },
      { label: 'Compression', value: '-73% (2.5MB)' },
      { label: 'Noise Budget', value: 'ε = 0.05' },
    ],
    stack: ['Python', 'MobileNetV2', 'Quantization', 'Adversarial ML', 'Medical AI', 'Edge Inference'],
    summary:
      'End-to-end medical AI robustness study compressing MobileNetV2 from 9MB to 2.5MB for low-cost hardware, then red-teaming it to uncover silent misdiagnosis vulnerability.',
    star: {
      situation:
        'High-accuracy medical vision models are often too heavy for budget edge phones and rarely audited for adversarial perturbation risk prior to deployment.',
      task:
        'Build an accurate, aggressively compressed brain tumor detector suited for affordable mobile devices and empirically test whether it resists imperceptible adversarial noise.',
      action:
        'Trained MobileNetV2 to 94% accuracy, applied quantization reducing size from 9MB to 2.5MB, and executed a 0.05-magnitude adversarial noise attack against the quantized classifier.',
      result:
        'Cut model footprint by 73% while preserving 94% clean accuracy, and documented a critical adversarial vulnerability proving edge medical AI requires robustness verification.',
    },
    architectureNote:
      'Trains MobileNetV2 to 94% validation accuracy, applies post-training quantization to reduce footprint from 9MB to 2.5MB, and evaluates prediction stability under ε = 0.05 perturbation noise.',
    archNodes: [
      { id: 'mri', label: 'MRI Input', sublabel: 'Preprocessing' },
      { id: 'quant', label: 'Quantized Net', sublabel: 'MobileNetV2 · 2.5MB', accent: true },
      { id: 'noise', label: 'Perturbation', sublabel: 'ε = 0.05 Noise Test', accent: true },
      { id: 'audit', label: 'Security Finding', sublabel: 'Robustness Gap' },
    ],
    highlights: [
      '94% tumor classification accuracy with 73% footprint reduction (9MB → 2.5MB).',
      'Optimized for constrained mobile device inference.',
      'Exposed prediction instability under 0.05-noise adversarial attacks.',
    ],
    interactiveLab: 'adversarial',
    statsBadge: 'Robustness Demo',
  },
  {
    id: 'deep-past-challenge',
    title: 'Deep Past: Akkadian MT',
    categoryLabel: 'Applied NLP · Kaggle',
    date: 'Feb 2026',
    tone: 'amber',
    tagline: 'End-to-end FLAN-T5 fine-tuning and evaluation pipeline for low-resource Akkadian-to-English machine translation.',
    categories: ['AI & ML', 'Automation & CI/CD'],
    repoUrl: 'https://github.com/Godkunn/DeepPastChallenge-Akkadian-English-Translation',
    metrics: [
      { label: 'Kaggle Score', value: '33.4' },
      { label: 'Global Rank', value: '#1261' },
      { label: 'Model', value: 'FLAN-T5' },
    ],
    stack: ['Python', 'FLAN-T5', 'Fine-Tuning', 'NLP', 'PyTorch', 'Evaluation Pipeline'],
    summary:
      'Reproducible low-resource machine translation workflow for ancient Akkadian tablets built under constrained compute budgets for the Kaggle Deep Past Challenge.',
    star: {
      situation:
        'Low-resource ancient language translation offers limited parallel text and high tokenization noise, compounded by strict GPU memory limits on accessible hardware.',
      task:
        'Build a repeatable fine-tuning and evaluation workflow capable of competitive translation scores without large multi-GPU clusters.',
      action:
        'Created corpus normalization scripts, tuned a memory-conscious FLAN-T5 fine-tuning schedule, and built automated validation tracking aligned with competition scoring.',
      result:
        'Achieved a verified 33.4 leaderboard score (Rank #1261) on Kaggle and published the reproducible pipeline under MIT License.',
    },
    architectureNote:
      'Custom preprocessing, memory-conscious FLAN-T5 fine-tuning schedule, and automated validation scoring producing a verified 33.4 leaderboard score.',
    archNodes: [
      { id: 'corpus', label: 'Akkadian Corpus', sublabel: 'Normalization' },
      { id: 'tok', label: 'Tokenizer', sublabel: 'Low-Resource Prep' },
      { id: 'flan', label: 'FLAN-T5 Tune', sublabel: 'Low-RAM Schedule', accent: true },
      { id: 'eval', label: 'Leaderboard', sublabel: '33.4 · Rank 1261', accent: true },
    ],
    highlights: [
      'End-to-end fine-tuning and evaluation pipeline engineered for low-resource hardware.',
      '33.4 leaderboard score (Rank #1261) on Kaggle Deep Past Challenge.',
      'Open-sourced under MIT License.',
    ],
  },
  {
    id: 'asset-flow',
    title: 'AssetFlow ERP',
    categoryLabel: 'Enterprise Systems',
    date: 'Jul 2026',
    tone: 'amber',
    tagline: 'Production-oriented TypeScript ERP architecture for tracking organizational assets and operational lifecycles.',
    categories: ['Full-Stack', 'Automation & CI/CD'],
    repoUrl: 'https://github.com/Godkunn/AssetFlow',
    metrics: [
      { label: 'Language', value: 'TypeScript' },
      { label: 'Community', value: '3 Forks' },
      { label: 'License', value: 'MIT' },
    ],
    stack: ['TypeScript', 'React', 'System Architecture', 'ERP Workflows'],
    summary:
      'Modular enterprise resource planning platform structured around clean production architecture and lifecycle management, earning 3 forks on GitHub.',
    star: {
      situation:
        'Growing teams quickly outgrow ad-hoc spreadsheets when tracking equipment ownership, maintenance schedules, and lifecycle approvals.',
      task:
        'Architect a clean, type-safe ERP foundation separating operational workflows, asset registries, and UI views.',
      action:
        'Modeled domain entities and state transitions in TypeScript with modular dashboard views and documented production architecture inside the repository.',
      result:
        'Delivered an MIT-licensed ERP blueprint that became my most-forked personal GitHub repository (3 forks).',
    },
    architectureNote:
      'Type-safe TypeScript domain architecture separating asset registries, state transitions, and dashboard reporting views.',
    archNodes: [
      { id: 'ui', label: 'ERP Interface', sublabel: 'TypeScript Views' },
      { id: 'core', label: 'Domain Layer', sublabel: 'Lifecycle State' },
      { id: 'store', label: 'Asset Ledger', sublabel: 'Structured Records', accent: true },
    ],
    highlights: [
      'Most-forked personal repository on GitHub (3 forks).',
      'Clean production architecture blueprint documented in README.',
    ],
  },
  {
    id: 'ocean-watch',
    title: 'Ocean-Watch',
    categoryLabel: 'Smart India Hackathon',
    date: 'Sep 2025',
    tone: 'neutral',
    tagline: 'Multi-service ocean hazard reporting platform combining regional map UI, backend ingestion, and an NLP service.',
    categories: ['Full-Stack', 'AI & ML'],
    repoUrl: 'https://github.com/Godkunn/Ocean-Watch',
    metrics: [
      { label: 'Event', value: 'SIH Project' },
      { label: 'Services', value: '3 Modules' },
      { label: 'Domain', value: 'Hazard Ops' },
    ],
    stack: ['HTML/CSS', 'JavaScript', 'Backend API', 'NLP Service', 'Geo Mapping'],
    summary:
      'Disaster-response reporting platform built for Smart India Hackathon separating regional map interfaces, backend ingestion, and an NLP processing microservice.',
    star: {
      situation:
        'Coastal hazard reports arrive unstructured from dispersed regions, slowing situational awareness during emergencies.',
      task:
        'Create a modular reporting system uniting citizen hazard maps, backend ingestion, and automated text categorization.',
      action:
        'Split the platform into dedicated frontend map views, a backend service, and an independent NLP service under Smart India Hackathon sprint constraints.',
      result:
        'Delivered a working three-module hazard reporting prototype with dedicated regional views for disaster response evaluation.',
    },
    architectureNote:
      'Three-part repository layout separating client map interfaces, backend services, and an NLP categorization microservice.',
    archNodes: [
      { id: 'map', label: 'Hazard Map UI', sublabel: 'Regional Views' },
      { id: 'be', label: 'Backend Service', sublabel: 'Report Ingestion', accent: true },
      { id: 'nlp', label: 'NLP Service', sublabel: 'Text Classification' },
    ],
    highlights: [
      'Modular frontend, backend, and NLP service architecture.',
      'Interactive regional hazard map templates for coastal and Northeast India.',
    ],
  },
];

export const ARCHIVE_REPOS: ArchiveRepo[] = [
  {
    name: 'JobSlash',
    description: 'Python automation build for job discovery & application workflows.',
    language: 'Python',
    updated: 'Nov 2026',
    url: 'https://github.com/Godkunn/JobSlash',
  },
  {
    name: 'TradeGOD-Algo',
    description: 'Algorithmic trading exploration and strategy experiments in Python.',
    language: 'Python',
    updated: 'Jul 2026',
    url: 'https://github.com/Godkunn/TradeGOD-Algo',
  },
  {
    name: 'MiniCRM',
    description: 'Lightweight customer relationship management app built with TypeScript.',
    language: 'TypeScript',
    updated: 'Sep 2025',
    url: 'https://github.com/Godkunn/MiniCRM',
  },
  {
    name: 'TrustScan',
    description: 'Trust and verification interface prototype (MIT License).',
    language: 'HTML',
    updated: 'Apr 2026',
    url: 'https://github.com/Godkunn/TrustScan',
  },
  {
    name: 'AR_ROM_STUDIO',
    description: 'Interactive JavaScript studio experiment.',
    language: 'JavaScript',
    updated: 'Aug 2026',
    url: 'https://github.com/Godkunn/AR_ROM_STUDIO',
  },
  {
    name: 'ParticleScatter',
    description: 'Real-time particle physics & visual canvas sketch.',
    language: 'JavaScript',
    updated: 'Dec 2026',
    url: 'https://github.com/Godkunn/ParticleScatter',
  },
  {
    name: 'Blinkit-grocery-delivery',
    description: 'Fast, clean grocery delivery frontend inspired by Blinkit.',
    language: 'TypeScript',
    updated: 'Apr 2026',
    url: 'https://github.com/Godkunn/Blinkit-grocery-delivery',
  },
  {
    name: 'SpaceTimeExplorer',
    description: 'Featured profile exploration project.',
    language: 'Web',
    updated: 'Jun 2025',
    url: 'https://github.com/Godkunn/SpaceTimeExplorer',
  },
];

export const OPEN_SOURCE_ITEMS: OpenSourcePR[] = [
  {
    repo: 'aiondemand/AIOD-rest-api',
    number: 'PR #690',
    title: '[MNT] Enable Windows CI Matrix',
    status: 'MERGED',
    date: 'Mar 3, 2026',
    summary:
      'Expanded GitHub Actions CI to Windows, resolving Pytest 8 and SQLite/PyMySQL failures across 120+ automated tests.',
    tags: ['GitHub Actions', 'Pytest 8', 'Windows CI', 'SQLite / PyMySQL'],
    impact: '120+ tests green',
    url: 'https://github.com/aiondemand/AIOD-rest-api/pull/690',
  },
  {
    repo: 'gradio-app/gradio',
    number: 'PR #12605',
    title: 'fix: Fix Textbox white background in dark mode',
    status: 'MERGED',
    date: 'Jan 5, 2026',
    summary:
      'Resolved a dark-mode rendering bug causing Textbox surfaces to flash white, shipped cleanly upstream.',
    tags: ['UI Bugfix', 'Dark Mode', 'Upstream Fix'],
    impact: 'Merged upstream',
    url: 'https://github.com/gradio-app/gradio/pull/12605',
  },
  {
    repo: 'sktime/sktime',
    number: 'Open Source Track',
    title: 'Estimator Regressions & Dependency Pinning',
    status: 'EXPERIENCE',
    date: 'Nov 2025 – Apr 2026',
    summary:
      'Resolved edge-case estimator regressions, pinned conflicting package dependencies for cross-version ML test stability, and enforced strict type validation.',
    tags: ['Time-Series ML', 'Static Typing', 'Dependency Management'],
    impact: 'Suite stabilization',
    url: 'https://github.com/Godkunn/sktime',
  },
  {
    repo: 'huggingface/transformers',
    number: 'PR #42979',
    title: 'Fix dtype mismatch in modeling_llava_next',
    status: 'CLOSED',
    date: 'Oct 2, 2026',
    summary:
      'Submitted a patch addressing a dtype mismatch in LLaVA-NeXT vision-language model code (closed unmerged after review cycle).',
    tags: ['Transformers', 'LLaVA-NeXT', 'PyTorch'],
    url: 'https://github.com/huggingface/transformers/pull/42979',
  },
];

export const CREDENTIALS: CredentialItem[] = [
  {
    title: 'Adobe Hackathon 2026 — Stage 3 Qualifier',
    issuer: 'Adobe India · National Competition',
    date: '2026',
    metric: 'Sole Team · NIT Agartala',
    tone: 'amber',
    description:
      'Advanced to Stage 3 nationally as the only qualifying team from NIT Agartala with the GEO & AI-Readiness Audit Marketplace.',
    link: 'https://github.com/Godkunn/ADOBE-PS-Round4',
    linkLabel: 'View Project',
  },
  {
    title: 'OpenVerse Hackathon — 2nd Runner-Up',
    issuer: 'GDG IIIT Agartala',
    date: '48-Hour Sprint',
    metric: 'Top 3 / 50+ Teams',
    tone: 'amber',
    description:
      'Awarded 2nd Runner-Up out of 50+ competing teams for shipping a production-grade full-stack MVP within 48 hours.',
  },
  {
    title: 'Smart India Hackathon — Ocean-Watch',
    issuer: 'Smart India Hackathon (SIH)',
    date: 'Sep 2025',
    metric: 'National Track Build',
    tone: 'neutral',
    description:
      'Architected a multi-service ocean hazard reporting platform combining regional map UI, backend ingestion, and NLP categorization.',
    link: 'https://github.com/Godkunn/Ocean-Watch',
    linkLabel: 'View Repo',
  },
  {
    title: 'Kaggle Deep Past Challenge',
    issuer: 'Kaggle · Applied NLP',
    date: 'Feb 2026',
    metric: '33.4 Score · Rank #1261',
    tone: 'emerald',
    description:
      'Engineered an end-to-end FLAN-T5 fine-tuning and evaluation workflow for low-resource Akkadian-to-English machine translation.',
    link: 'https://github.com/Godkunn/DeepPastChallenge-Akkadian-English-Translation',
    linkLabel: 'View Pipeline',
  },
];

export const CODOLIO_STATS = {
  syncedAt: 'Dec 2026',
  totalSolved: 362,
  activeDays: 226,
  contestsTotal: 13,
  globalRanks: [
    { label: 'C-Score Rank', value: '#7,619' },
    { label: 'LeetCode Rating Rank', value: '#9,068' },
    { label: 'Total Questions Rank', value: '#23,327' },
  ],
  leetcode: {
    handle: 'AyushKunn',
    url: 'https://leetcode.com/u/AyushKunn',
    rating: 1573,
    maxRating: 1618,
    solved: 241,
    easy: 72,
    medium: 121,
    hard: 48,
    activeDays: 207,
    maxStreak: 131,
    contests: 3,
    latestContest: 'Weekly Contest 500 · Rank 15,527 (May 3, 2026)',
  },
  codechef: {
    handle: 'godkun',
    url: 'https://www.codechef.com/users/godkun',
    rating: 1660,
    maxRating: 1660,
    stars: 3,
    solved: 121,
    activeDays: 22,
    maxStreak: 6,
    contests: 10,
    latestContest: 'Starters 234 (Rated) · Rank 625 (Apr 15, 2026)',
  },
  githubDev: {
    contributions: 593,
    commits: 523,
    prs: 5,
    repos: 46,
    activeDays: 98,
    languages: [
      { name: 'Python', pct: 46, color: '#F59E0B' },
      { name: 'HTML', pct: 27, color: '#E07A5F' },
      { name: 'TypeScript', pct: 15, color: '#38BDF8' },
      { name: 'JavaScript', pct: 10, color: '#FACC15' },
      { name: 'Svelte', pct: 1, color: '#FB7185' },
      { name: 'Others', pct: 1, color: '#64748B' },
    ],
  },
};

export const DSA_TOPICS: TopicStat[] = [
  { name: 'Arrays', count: 158 },
  { name: 'Math', count: 68 },
  { name: 'HashMap & Set', count: 58 },
  { name: 'String', count: 50 },
  { name: 'Dynamic Programming', count: 48 },
  { name: 'Sorting', count: 36 },
  { name: 'Matrix', count: 29 },
  { name: 'Binary Search', count: 28 },
  { name: 'Greedy Algorithms', count: 28 },
  { name: 'Simulation', count: 25 },
  { name: 'Bit Manipulation', count: 16 },
  { name: 'Two Pointers', count: 14 },
  { name: 'DFS', count: 14 },
  { name: 'Sliding Window', count: 10 },
  { name: 'Enumeration', count: 10 },
  { name: 'BFS', count: 9 },
  { name: 'Trees', count: 8 },
  { name: 'Recursion', count: 8 },
  { name: 'Graph Theory', count: 7 },
  { name: 'Ordered Set', count: 7 },
  { name: 'Design', count: 6 },
  { name: 'Binary Tree', count: 6 },
  { name: 'Union-Find', count: 6 },
  { name: 'Backtracking', count: 5 },
  { name: 'Divide & Conquer', count: 5 },
  { name: 'Brainteaser', count: 5 },
  { name: 'Segment Tree', count: 4 },
  { name: 'Game Theory', count: 4 },
  { name: 'Queue & Stacks', count: 4 },
  { name: 'Linked Lists', count: 4 },
  { name: 'Shortest Path', count: 3 },
  { name: 'Monotonic Stack', count: 3 },
  { name: 'Bitmask', count: 2 },
  { name: 'Monotonic Queue', count: 1 },
  { name: 'Trie', count: 1 },
  { name: 'Binary Indexed Tree', count: 1 },
  { name: 'Sweep Line', count: 1 },
];

export const BADGES: BadgeItem[] = [
  { platform: 'LeetCode', title: '50 Days Badge 2026', meta: 'Apr 2026' },
  { platform: 'LeetCode', title: '100 Days Badge 2025', meta: 'Dec 2025' },
  { platform: 'LeetCode', title: 'Dec LeetCoding Challenge', meta: 'Dec 2025' },
  { platform: 'LeetCode', title: 'Nov LeetCoding Challenge', meta: 'Nov 2025' },
  { platform: 'LeetCode', title: 'Oct LeetCoding Challenge', meta: 'Oct 2025' },
  { platform: 'LeetCode', title: '50 Days Badge 2025', meta: 'Oct 2025' },
  { platform: 'CodeChef', title: '5-Day Streak', meta: 'Bronze' },
  { platform: 'CodeChef', title: '50 Problems Solved', meta: 'Bronze' },
  { platform: 'CodeChef', title: '5 Contests Participated', meta: 'Bronze' },
  { platform: 'GitHub', title: 'Pull Shark', meta: 'Merged PRs' },
  { platform: 'GitHub', title: 'YOLO', meta: 'Achievement' },
];

export const SKILL_GROUPS: { index: string; title: string; tone: IconTone; items: string[] }[] = [
  {
    index: '01',
    title: 'Languages',
    tone: 'amber',
    items: ['Python', 'JavaScript (ES6+)', 'TypeScript', 'SQL', 'C++'],
  },
  {
    index: '02',
    title: 'Web, Mobile & APIs',
    tone: 'neutral',
    items: ['React.js', 'Capacitor', 'FastAPI', 'Flask', 'REST APIs', 'WebSockets', 'AsyncIO'],
  },
  {
    index: '03',
    title: 'DevOps & Automation',
    tone: 'neutral',
    items: ['Docker', 'GitHub Actions', 'Pytest', 'Cloudflare Tunnels', 'Git', 'PostgreSQL', 'Redis', 'SQLite', 'MongoDB'],
  },
  {
    index: '04',
    title: 'AI, ML & Core CS',
    tone: 'amber',
    items: ['LLM Tool-Calling', 'Structured Outputs', 'LangGraph', 'PyTorch / FLAN-T5', 'DSA', 'System Design', 'DBMS', 'OS'],
  },
  {
    index: '05',
    title: 'Security & Testing',
    tone: 'emerald',
    items: [
      'JWT Auth',
      'AES-256 (EAX / GCM)',
      'PBKDF2',
      'Pydantic Validation',
      'SSRF Guards',
      'AI Guardrails',
      'Access Isolation',
    ],
  },
];
