export const SITE_CONFIG = {
  name: 'Upanta Baidya',
  shortName: 'Upanta',
  handle: 'ubturja',
  designation: 'ML, Robot Learning & Full-Stack Developer',
  tagline:
    'CS graduate building privacy-aware AI systems, cooperative robotics simulations, and clean full-stack software.',
  location: 'Cumilla, Bangladesh',
  timezone: 'Asia/Dhaka',
  status: 'Open to Research & Engineering Roles',
  email: 'ubturja03@gmail.com',
  phone: '+880 1703 874475',
  phoneHref: 'tel:+8801703874475',
  whatsapp: '+880 1895-675801',
  whatsappHref: 'https://wa.me/8801895675801',
  githubUsername: 'ubturja',
  githubUrl: 'https://github.com/ubturja',
  linkedinUrl: 'https://www.linkedin.com/in/upantabaidya',
  instagramUrl: 'https://www.instagram.com/__tuwurjo__/',
  profileImage: '/images/profile.jpeg',
  resumePath: '/resume/Upanta_Baidya_CV.pdf',
  resumeFilename: 'Upanta_Baidya_CV.pdf',
};

export const ABOUT = {
  intro: [
    "I started coding as a hobby to solve competitive programming problems — mostly because they felt like fun math puzzles I could test instantly. That curiosity turned into a Computer Science (Hons) degree in Software Engineering at INTI International University, Malaysia, and eventually led me into machine learning, federated learning, and robotics.",
    'Right now, I spend most of my time developing ML and AI systems, exploring robot learning and cooperative manipulation in simulation, and building full-stack prototypes that bridge research with usable software.',
    'The work I enjoy most sits close to the hardware or pushes my curiosity: embedded systems development, real-time simulations, and fun side projects where an idea goes from scratch to a working demo.',
  ],
  hobbies: [
    {
      name: 'Photography',
      detail: 'Capturing everyday light, streets, and candid moments.',
      link: 'https://www.instagram.com/__tuwurjo__/',
      linkLabel: '@__tuwurjo__',
    },
    {
      name: 'Playing Music',
      detail: 'Unwinding with melodies and rhythm away from the screen.',
    },
    {
      name: 'Football',
      detail: 'Playing, watching, and appreciating clean team tactics.',
    },
    {
      name: 'Anime',
      detail: 'Great storytelling, animation craft, and late-night arcs.',
    },
  ],
  researchInterests: [
    'Robot Learning & Cooperative Manipulation',
    'Computer Vision & Multimodal Perception',
    'Federated & Privacy-Preserving Learning',
    'Trustworthy AI',
    'Embedded & Cyber-Physical Systems',
  ],
};

export interface SkillItem {
  name: string;
  level: number;
  note?: string;
}

export interface SkillCategory {
  id: string;
  label: string;
  description: string;
  items: SkillItem[];
}

export const SKILL_RADAR = [
  { domain: 'AI / ML & CV', score: 90 },
  { domain: 'Python & Research', score: 92 },
  { domain: 'Full-Stack Web', score: 86 },
  { domain: 'Backend & APIs', score: 85 },
  { domain: 'Robotics & Sim', score: 74 },
  { domain: 'Data & DevOps', score: 78 },
  { domain: 'Web3 / Solidity', score: 72 },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    label: 'Languages',
    description: 'Core languages used across research, APIs, smart contracts, and competitive programming.',
    items: [
      { name: 'Python', level: 94, note: 'Primary for ML, FL & PyBullet' },
      { name: 'TypeScript', level: 88, note: 'Next.js, React & APIs' },
      { name: 'JavaScript', level: 86, note: 'Frontend & Node workflows' },
      { name: 'SQL', level: 84, note: 'PostgreSQL, MySQL, SQLite' },
      { name: 'PHP', level: 78, note: 'Laravel production internship' },
      { name: 'C++', level: 74, note: 'Competitive programming & logic' },
      { name: 'Java', level: 72, note: 'OOP & desktop systems' },
      { name: 'Solidity', level: 70, note: 'Escrow & provenance contracts' },
    ],
  },
  {
    id: 'ai-robotics',
    label: 'AI / ML, Vision & Robotics',
    description: 'Frameworks for training, privacy-preserving aggregation, explainability, and physics simulation.',
    items: [
      { name: 'PyTorch', level: 90, note: 'ResNet-50 & EfficientNet-B3' },
      { name: 'Flower & Opacus', level: 86, note: 'Federated learning & DP-FedAvg' },
      { name: 'scikit-learn & pandas', level: 88, note: 'Tabular & forecasting pipelines' },
      { name: 'OpenCV & YOLOv8', level: 82, note: 'Detection & severity heuristics' },
      { name: 'Grad-CAM', level: 80, note: 'Visual explainability heatmaps' },
      { name: 'PyBullet', level: 76, note: 'Cooperative two-robot transport' },
    ],
  },
  {
    id: 'software',
    label: 'Full-Stack & APIs',
    description: 'Production web interfaces, REST endpoints, background queues, and real-time dashboards.',
    items: [
      { name: 'Next.js & React', level: 88, note: 'App Router, UI systems & TS' },
      { name: 'FastAPI', level: 86, note: 'ML inference & async services' },
      { name: 'Laravel', level: 82, note: 'CRM & HRMS modules, queues, RBAC' },
      { name: 'Node.js & Express', level: 78, note: 'REST APIs & middleware' },
      { name: 'Flask & Socket.IO', level: 76, note: 'Live forecasting dashboards' },
      { name: 'SQLAlchemy & REST', level: 84, note: 'Schema & service integration' },
    ],
  },
  {
    id: 'infra',
    label: 'Data, Infra & Web3',
    description: 'Containers, relational & document stores, decentralized storage, and developer tooling.',
    items: [
      { name: 'PostgreSQL / MySQL', level: 85, note: 'Audit trails & multi-tenancy' },
      { name: 'Docker & Compose', level: 82, note: 'Multi-service prototypes' },
      { name: 'Git & GitHub', level: 90, note: 'Workflows & CI-ready repos' },
      { name: 'Hardhat / ethers.js', level: 72, note: 'Smart contract dev & tests' },
      { name: 'IPFS / Pinata', level: 70, note: 'Artifact & model pinning' },
      { name: 'MongoDB / SQLite', level: 78, note: 'App logs & lightweight stores' },
    ],
  },
];

export const EDUCATION = [
  {
    degree: 'Bachelor of Computer Science (Hons)',
    major: 'Major in Software Engineering',
    institution: 'INTI International University, Malaysia',
    period: 'August 2023 – June 2026 (Completed)',
    metric: 'CGPA 3.13 / 4.00 · 120 Credits',
    details: [
      'Medium of instruction: English (all programmes and assessments conducted in English).',
      'Strong upward trajectory across final sessions: GPA 3.41 (Aug 2025) → 3.90 (Jan 2026) → 4.00 (Jun 2026 internship session).',
      'Key coursework: Final Year Project II (A+), Internship (A+), Machine Learning (A), Final Year Project I (A), Artificial Intelligence (A-), Systems Analysis & Design (A-), OOP (B+), Software Engineering (B+), Software Quality (B+), Concurrent & Real-Time Systems (B), Intro to Data Analytics (B+).',
    ],
  },
];

export const EXPERIENCE = [
  {
    role: 'Software Engineering Intern',
    company: 'MTS Innovation Sdn. Bhd.',
    period: 'June 2026 – September 2026',
    type: 'Internship',
    summary:
      'Built backend APIs, queue-based workflows, and full-stack modules across two enterprise platforms.',
    projects: [
      {
        name: 'HeadHunt AI — AI-First CRM System',
        stack: ['PHP', 'Laravel', 'MySQL', 'JavaScript', 'REST APIs', 'Laravel Queues', 'Scout', 'Meilisearch'],
        bullets: [
          'Delivered three core CRM API modules (Candidates, Jobs, Companies) with complete CRUD workflows via Laravel REST endpoints.',
          'Automated Excel export processing with queue-based background jobs, lifecycle-status tracking, and memory-safe row limits.',
          'Implemented multi-tenant team isolation and role-based access control (Spatie RBAC, Laravel Scout, Meilisearch filtering).',
        ],
      },
      {
        name: 'MTSI HRMS — Attendance & Leave Management System',
        stack: ['Laravel 13', 'React', 'TypeScript', 'PostgreSQL', 'Docker', 'REST APIs'],
        bullets: [
          'Delivered attendance and leave-management workflows, including leave-quota management and Malaysia/Hong Kong holiday policies.',
          'Designed a PostgreSQL schema with audit-trail fields, team-membership history, and enforced relationships secured with Admin/Employee permissions and token-based API authorization.',
        ],
      },
    ],
  },
];

export const PUBLICATION = {
  title:
    'FedAuthentiChain: A Blockchain-Enabled Federated Learning Marketplace Framework for Healthcare AI with Future Dynamic ID and Counterfeit Extension',
  authors: 'Baidya, U., Mahmood, A., Ikram, M., Saleem, S. M. U., & Azzuhri, S. R. (2027)',
  venue: 'Computers, Materials & Continua, 90(1), Article 107',
  published: 'Published 24 November 2026',
  doi: '10.32604/cmc.2026.087158',
  doiUrl: 'https://doi.org/10.32604/cmc.2026.087158',
  badge: 'First-Author Article',
  summary:
    'Proof-of-concept framework combining federated learning, leave-one-out contribution valuation, reputation-aware token incentives, differential privacy, and blockchain-anchored model provenance. Principal ML experiments used manifest-label surrogate features; full clinical-image validation and hospital deployment were outside the study scope.',
};

export const LEADERSHIP = [
  {
    role: 'Chairperson',
    org: '29th INTI IU Tech Club',
    period: 'January 2025 – May 2026',
    detail:
      'Led an 11-officer committee serving a 300+ member technology club; coordinated strategy, officer responsibilities, technical events, workshops, and industry engagement.',
  },
  {
    role: 'Student Ambassador',
    org: 'Career Services, INTI International University',
    period: 'January 2026 – May 2026',
    detail: 'Supported career fairs, employer information sessions, and résumé workshops.',
  },
  {
    role: 'Technical Infrastructure Officer',
    org: '28th INTI IU Tech Club',
    period: 'March 2024 – November 2024',
    detail: 'Maintained technical infrastructure, audiovisual, and live-streaming support across events and guest sessions.',
  },
];

export const AWARDS = [
  {
    title: 'Gold Award (Regional)',
    event: 'NASA Space Apps Challenge, Kuala Lumpur',
    year: '2025',
    detail: 'Top finish among 150+ teams.',
  },
  {
    title: 'Silver Award (Global)',
    event: 'International Inter Varsity Innovation Challenge',
    year: '2025',
    detail: 'Top finish among 200+ participants.',
  },
  {
    title: '2nd Place',
    event: 'DevMatch Hackathon, APUBCC',
    year: '2024',
    detail: 'Built and pitched a working prototype under hackathon constraints.',
  },
];

export const LANGUAGES_SPOKEN = [
  { name: 'English', note: "Medium of instruction throughout Bachelor's programme" },
  { name: 'Bengali', note: 'Native' },
  { name: 'Bahasa Melayu', note: 'Coursework: Bahasa Melayu Komunikasi 2 (Grade A)' },
];

export const VIDEO_RESUME_CHAPTERS = [
  {
    id: 'intro',
    time: '00:00',
    endTime: '00:25',
    title: 'Designation & Introduction',
    duration: '25s',
    summary:
      'Hi, I am Upanta Baidya — a Computer Science graduate focused on ML, robot learning, and full-stack software engineering.',
  },
  {
    id: 'journey',
    time: '00:25',
    endTime: '01:00',
    title: '30-Second Work Journey',
    duration: '35s',
    summary:
      'From competitive programming puzzles to a published healthcare AI framework (FedAuthentiChain), an industry internship at MTS Innovation, and multi-robot simulations.',
  },
  {
    id: 'learned',
    time: '01:00',
    endTime: '01:35',
    title: 'What I Have Learned So Far',
    duration: '35s',
    summary:
      'Building end-to-end systems: privacy-preserving federated learning, explainable computer vision, Laravel/PostgreSQL APIs, Dockerized prototypes, and PyBullet physics sims.',
  },
  {
    id: 'next',
    time: '01:35',
    endTime: '01:55',
    title: 'What I Plan to Learn Next',
    duration: '20s',
    summary:
      'Deeper work in robot learning, cooperative manipulation, embedded systems, and deploying ML models efficiently on real-world hardware.',
  },
];

export const NOW_ITEMS = [
  {
    status: 'Building',
    title: 'Two-Robot Cooperative Transport Simulation',
    detail: 'Refining symmetric, spread, and asymmetric placement experiments across box & U-shaped payloads in PyBullet.',
  },
  {
    status: 'Learning',
    title: 'Robot Learning & Embedded Systems',
    detail: 'Bridging simulation policies with low-level control, real-time constraints, and sensor-actuator loops.',
  },
  {
    status: 'Exploring',
    title: 'Research-Based Graduate Study',
    detail: 'Targeting applied ML, trustworthy AI, and cooperative robotics opportunities.',
  },
  {
    status: 'Shipping',
    title: 'Personal Portfolio & Open-Source Polish',
    detail: 'Documenting prototypes, sharing technical stories, and preparing a concise 2-minute video resume.',
  },
];

export const DESK_SETUP = [
  {
    category: 'Editor & Terminal',
    items: [
      { name: 'VS Code', detail: 'Primary editor for TypeScript, Python & Solidity' },
      { name: 'Windows Terminal + PowerShell', detail: 'Fast local builds, Git & Docker workflows' },
      { name: 'Git & GitHub', detail: 'Version control, experiments & static Pages deploys' },
    ],
  },
  {
    category: 'ML & Robotics Stack',
    items: [
      { name: 'Python + PyTorch', detail: 'Training, evaluation & Grad-CAM inspection' },
      { name: 'PyBullet', detail: 'Physics-based cooperative multi-agent simulation' },
      { name: 'Flower & Opacus', detail: 'Federated training loops & differential privacy' },
    ],
  },
  {
    category: 'Web & Backend Tooling',
    items: [
      { name: 'Next.js + Tailwind CSS', detail: 'Clean interfaces, motion & static exports' },
      { name: 'Docker Compose', detail: 'Reproducible multi-service prototypes' },
      { name: 'Postman & TablePlus', detail: 'REST endpoint & PostgreSQL inspection' },
    ],
  },
  {
    category: 'Off-Screen Essentials',
    items: [
      { name: 'Camera / Mobile Lens', detail: 'Everyday street & light photography' },
      { name: 'Music Instrument', detail: 'Breaks between debugging sessions' },
      { name: 'Notebook & Pen', detail: 'Algorithm sketches, math & robot layouts' },
    ],
  },
];

export const ARCHITECTURE_FLOWS = [
  {
    id: 'medmarket',
    title: 'MedMarket (FL + Blockchain)',
    subtitle: 'Privacy-preserving training, contribution valuation, and on-chain provenance.',
    steps: [
      { stage: '01', label: 'Hospital Clients', tech: 'Flower · PyTorch · ResNet-50', detail: 'Local training on age-stratified manifests with Opacus differential privacy (ε=1.0038).' },
      { stage: '02', label: 'Aggregation & Valuation', tech: 'FedAvg · Coordinate Median · LOO', detail: 'Leave-one-out valuation cuts 10-client runtime from 1.033s to 0.028s per round (~36.3×).' },
      { stage: '03', label: 'Artifact Storage', tech: 'IPFS / Pinata · FastAPI', detail: 'Pinned model updates and experiment metadata indexed with PostgreSQL.' },
      { stage: '04', label: 'Incentives & Provenance', tech: 'Solidity · Hardhat · React', detail: 'Ethereum smart contracts record reputation-aware token incentives and model provenance.' },
    ],
  },
  {
    id: 'robotics',
    title: 'Cooperative Transport Sim',
    subtitle: 'Closed-loop two-agent object manipulation in PyBullet.',
    steps: [
      { stage: '01', label: 'Scenario Setup', tech: 'PyBullet · Rigid Bodies', detail: 'Spawn box-shaped or U-shaped payloads with varied masses and friction configs.' },
      { stage: '02', label: 'Agent Placement', tech: 'Symmetric · Spread · Asymmetric', detail: 'Initialize two cooperative agents around the payload geometry to test grip stability.' },
      { stage: '03', label: 'Physics Rollout', tech: 'Python Control Loop', detail: 'Track bilateral contact forces, applied velocity commands, and drift over time.' },
      { stage: '04', label: 'Coordination Metrics', tech: 'Displacement · Yaw · Success', detail: 'Evaluate task completion across layouts to quantify rotational stability.' },
    ],
  },
  {
    id: 'skin-cancer',
    title: 'Multimodal Skin-Lesion AI',
    subtitle: 'Image + patient metadata fusion with explainable predictions.',
    steps: [
      { stage: '01', label: 'Multimodal Input', tech: 'HAM10000 · Patient Metadata', detail: 'Pair dermoscopic images with structured clinical metadata across 7 lesion classes.' },
      { stage: '02', label: 'Feature Fusion', tech: 'EfficientNet-B3 · PyTorch', detail: 'Fuse visual backbone embeddings with normalized metadata using class-weighted loss.' },
      { stage: '03', label: 'Explain & Gate', tech: 'Grad-CAM · Entropy Heuristic', detail: 'Generate visual attention maps and flag low-confidence/high-entropy outputs.' },
      { stage: '04', label: 'Serve & Log', tech: 'FastAPI · Streamlit · SQLite', detail: 'Serve experimental predictions with Grad-CAM overlays and persistent scan logging.' },
    ],
  },
];
