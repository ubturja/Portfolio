export interface ProjectItem {
  slug: string;
  name: string;
  shortTitle: string;
  subtitle: string;
  category: 'AI / ML & Web3' | 'Robotics Simulation' | 'Computer Vision' | 'Forecasting & IoT' | 'Web3 Prototype';
  status: string;
  year: string;
  featured: boolean;
  primaryMetric: string;
  brief: string;
  description: string;
  techStack: string[];
  githubUrl: string;
  liveUrl?: string;
  liveLabel?: string;
  highlights: string[];
  challenges: string[];
  futurePlans: string[];
  accentTheme: 'emerald' | 'sky' | 'amber' | 'violet' | 'zinc' | 'rose';
  motif: 'network' | 'robotics' | 'vision' | 'grid' | 'waves' | 'blocks';
}

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'medmarket',
    name: 'MedMarket',
    shortTitle: 'MedMarket',
    subtitle: 'Decentralized Federated Learning Marketplace for Healthcare AI',
    category: 'AI / ML & Web3',
    status: "Bachelor's FYP · Published",
    year: '2026',
    featured: true,
    primaryMetric: '~36.3× faster LOO valuation',
    brief:
      'A privacy-preserving federated learning marketplace integrating Flower/PyTorch, Opacus differential privacy, FastAPI/PostgreSQL, React, Ethereum smart contracts, and IPFS.',
    description:
      'Developed as my Bachelor’s Final Year Project and closely connected to my first-author publication FedAuthentiChain in Computers, Materials & Continua. MedMarket lets multiple healthcare clients collaboratively train a 14-label ResNet-50 model without pooling raw patient records, while measuring client contributions and anchoring model provenance on-chain.',
    techStack: [
      'Python',
      'PyTorch',
      'TorchVision',
      'Flower',
      'Opacus',
      'FastAPI',
      'PostgreSQL',
      'React',
      'TypeScript',
      'Solidity',
      'Hardhat',
      'IPFS/Pinata',
      'Docker Compose',
    ],
    githubUrl: 'https://github.com/ubturja/MedMarket',
    liveLabel: 'Local Prototype (No Public Deployment)',
    highlights: [
      '14-label ResNet-50 client model with age-stratified manifests (223,414 labelled records; dataset excluded from repo).',
      'DP-FedAvg micro-AUROC 0.7292 at ε=1.0038 vs 0.7704 for non-private FedAvg (10 clients, 8 rounds, 10 seeds).',
      'Leave-one-out contribution valuation cut runtime from 1.033 s to 0.028 s per round compared with Monte Carlo estimation.',
      'Full prototype stack wired with FedAvg, coordinate-wise median aggregation, smart contracts, and IPFS artifact pinning.',
    ],
    challenges: [
      'Balancing differential privacy noise (Opacus) against multi-label medical classification utility across 10 simulated clients.',
      'Reducing contribution-valuation latency so rounds stay practical instead of bottlenecking on permutation sampling.',
      'Coordinating four separate layers (ML training core, FastAPI/Postgres backend, Hardhat smart contracts, and React UI) cleanly inside Docker Compose.',
    ],
    futurePlans: [
      'Validate the full pipeline on clinical imaging cohorts beyond surrogate manifest-label benchmarks.',
      'Add dynamic participant identity verification and counterfeit-model detection extensions.',
      'Deploy a public interactive simulation sandbox so reviewers can step through FL rounds in the browser.',
    ],
    accentTheme: 'emerald',
    motif: 'network',
  },
  {
    slug: 'cooperative-transport-sim',
    name: 'Two-Robot Cooperative Transport',
    shortTitle: 'Cooperative Transport Sim',
    subtitle: 'Physics-Based Multi-Agent Object Transport Simulation',
    category: 'Robotics Simulation',
    status: 'Ongoing Research Sim',
    year: '2026',
    featured: true,
    primaryMetric: 'Box & U-shaped payloads',
    brief:
      'PyBullet simulation evaluating how two cooperating robots transport rigid objects across symmetric, spread, and asymmetric placements.',
    description:
      'An independent robotics simulation built to study cooperative manipulation dynamics before touching physical hardware. Two simulated agents jointly push and guide box-shaped and U-shaped rigid payloads while the evaluation suite logs displacement, object yaw drift, bilateral contact rates, and task success across varying masses and layouts.',
    techStack: ['Python', 'PyBullet', 'NumPy', 'Physics Simulation', 'Multi-Agent Control'],
    githubUrl: 'https://github.com/ubturja/cooperative_transport_sim',
    liveLabel: 'Python Simulation (Run Locally)',
    highlights: [
      'Supports box-shaped and U-shaped rigid payloads with configurable mass and friction.',
      'Systematically compares symmetric, spread, and asymmetric robot placement geometries.',
      'Logs displacement, object yaw stability, bilateral contact rates, and overall task success.',
    ],
    challenges: [
      'Preventing unilateral pushing and excessive rotational yaw when payloads are asymmetric or heavier.',
      'Maintaining stable bilateral contact inside PyBullet’s discrete physics timestep without jitter.',
      'Designing repeatable experiment metrics that clearly separate placement failure from controller failure.',
    ],
    futurePlans: [
      'Train reinforcement learning / policy-based controllers to adapt grip forces dynamically during transport.',
      'Add obstacle avoidance and curved target trajectories to stress-test coordination.',
      'Port simplified behaviors onto small embedded differential-drive robots for sim-to-real testing.',
    ],
    accentTheme: 'sky',
    motif: 'robotics',
  },
  {
    slug: 'detect-skin-cancer',
    name: 'Multimodal Skin-Lesion AI',
    shortTitle: 'Skin-Lesion AI',
    subtitle: 'Classification & Grad-CAM Explainability on HAM10000',
    category: 'Computer Vision',
    status: 'Experimental Prototype',
    year: '2025',
    featured: true,
    primaryMetric: '96.32% macro OvR AUC',
    brief:
      'Multimodal EfficientNet-B3 system fusing dermoscopic images with patient metadata, Grad-CAM visual explanations, and uncertainty rejection.',
    description:
      'A seven-class skin-lesion classification pipeline built on HAM10000. Rather than relying only on pixels, the model fuses EfficientNet-B3 image representations with patient metadata, uses class-weighted training for imbalance, and pairs predictions with Grad-CAM heatmaps plus confidence/entropy rejection heuristics logged to SQLite.',
    techStack: ['Python', 'PyTorch', 'EfficientNet-B3', 'HAM10000', 'Grad-CAM', 'FastAPI', 'Streamlit', 'SQLite'],
    githubUrl: 'https://github.com/ubturja/Detect-Skin-Cancer',
    liveLabel: 'Streamlit App (Experimental)',
    highlights: [
      '83.63% test accuracy, 84.48% weighted F1, and 96.32% macro one-vs-rest AUC on a 1,503-image held-out test set.',
      'Fuses image embeddings with structured patient metadata for stronger context across seven lesion classes.',
      'Includes Grad-CAM explainability, confidence/entropy-based rejection heuristics, and SQLite prediction logging.',
    ],
    challenges: [
      'Handling severe class imbalance across the seven HAM10000 lesion categories without hurting minority recall.',
      'Keeping fused metadata branches from dominating or underfitting relative to high-dimensional image features.',
      'Communicating uncertainty responsibly — results are strictly experimental, not clinical validation.',
    ],
    futurePlans: [
      'Evaluate model calibration (ECE) and test out-of-distribution robustness on external dermatology datasets.',
      'Optimize inference with ONNX/quantization for faster CPU and edge deployment.',
      'Refine the interactive UI to compare Grad-CAM overlays across competing top-k predictions.',
    ],
    accentTheme: 'amber',
    motif: 'vision',
  },
  {
    slug: 'agrisight',
    name: 'AgriSight',
    shortTitle: 'AgriSight',
    subtitle: 'Crop-Disease Detection and Field Monitoring App',
    category: 'Computer Vision',
    status: 'Prototype',
    year: '2025',
    featured: false,
    primaryMetric: 'YOLOv8 + severity heuristics',
    brief:
      'Crop-disease monitoring workflow with YOLOv8 inference, confidence gating, healthy-class fallback, and scan history tracking.',
    description:
      'An end-to-end computer vision web app designed to help users upload leaf images, detect potential diseases with YOLOv8, estimate affected severity using bounding-box coverage heuristics, and maintain a searchable scan history in SQLite.',
    techStack: ['Python', 'YOLOv8', 'OpenCV', 'FastAPI', 'React', 'SQLite'],
    githubUrl: 'https://github.com/ubturja/AgriSight',
    liveLabel: 'Local Full-Stack Prototype',
    highlights: [
      'Complete image upload, inference, and scan-history workflows across React and FastAPI.',
      'Confidence gating and healthy-class fallback reduce noisy false positives on uncertain photos.',
      'Box-coverage-based severity heuristics translate raw detections into understandable summaries.',
    ],
    challenges: [
      'Designing sensible fallback behavior when field images are blurry, poorly lit, or outside expected framing.',
      'Structuring clean FastAPI endpoints so heavy OpenCV/YOLO processing remains separated from the UI.',
      'Noting transparently that the public repository excludes trained weights and reproducible accuracy benchmarks.',
    ],
    futurePlans: [
      'Add reproducible evaluation notebooks and publish lightweight fine-tuned demo weights.',
      'Build segmentation-based lesion area estimation for more accurate severity scoring than bounding boxes.',
      'Support offline-first mobile image capture for low-connectivity agricultural settings.',
    ],
    accentTheme: 'violet',
    motif: 'grid',
  },
  {
    slug: 'airflow',
    name: 'AirFlow',
    shortTitle: 'AirFlow',
    subtitle: 'NASA TEMPO-Powered Air-Quality Forecasting Prototype',
    category: 'Forecasting & IoT',
    status: 'Hackathon / Prototype',
    year: '2025',
    featured: false,
    primaryMetric: '10 km spatial matching',
    brief:
      'Spatial-temporal air-quality prototype matching simulated satellite-grid and ground-station readings within a configurable 10 km Haversine radius.',
    description:
      'Built around neighbourhood-scale air quality awareness, AirFlow pairs hourly simulated satellite-grid data with ground-station observations using Haversine distance matching, then feeds Random Forest and linear regression models behind a Flask + Socket.IO interface.',
    techStack: ['Python', 'pandas', 'scikit-learn', 'Random Forest', 'Flask', 'Socket.IO', 'JavaScript'],
    githubUrl: 'https://github.com/ubturja/AirFlow',
    liveLabel: 'Flask + Socket.IO Prototype',
    highlights: [
      'Hourly spatial matching within a configurable 10 km radius using Haversine distance.',
      'Compares Random Forest and linear-regression baseline forecasts over simulated time-series data.',
      'Real-time updates piped cleanly to the dashboard via Socket.IO.',
    ],
    challenges: [
      'Aligning asynchronous hourly satellite grids with irregular ground-station snapshots.',
      'Handling sparse neighbourhoods gracefully while keeping UI feedback responsive.',
      'Clearly separating simulated prototype inputs from verified live external data integrations.',
    ],
    futurePlans: [
      'Connect verified live air-quality and weather APIs with automated fallback caching.',
      'Add gradient-boosted or temporal forecasting models for multi-day horizon stability.',
      'Introduce neighbourhood alert thresholds and historical trend comparisons.',
    ],
    accentTheme: 'rose',
    motif: 'waves',
  },
  {
    slug: 'farmmate',
    name: 'FarmMate',
    shortTitle: 'FarmMate',
    subtitle: 'Decentralised Agriculture Marketplace Prototype',
    category: 'Web3 Prototype',
    status: 'Multi-Service Prototype',
    year: '2025',
    featured: false,
    primaryMetric: '6-state escrow contract',
    brief:
      'Eight-service Docker Compose prototype combining a six-state Solidity escrow workflow with React, Express, PostgreSQL, and Hardhat.',
    description:
      'FarmMate explores how transparent on-chain escrow can support agricultural transactions between growers and buyers. It models a six-state Solidity escrow lifecycle complete with ownership, payment, transition, refund, and reentrancy protections wrapped inside a multi-service Dockerized architecture.',
    techStack: ['Solidity', 'React', 'Express', 'PostgreSQL', 'Hardhat', 'Docker Compose'],
    githubUrl: 'https://github.com/ubturja/FarmMate',
    liveLabel: 'Docker Compose Prototype',
    highlights: [
      'Six-state Solidity escrow workflow with ownership, payment, transition, refund, and reentrancy guards.',
      'Eight-service Docker Compose orchestration linking frontend, backend, database, and local chain.',
      'Cleanly documented boundaries where IPFS and AI-analysis components remain mock integrations.',
    ],
    challenges: [
      'Ensuring strict state-machine transitions and refund guards inside Solidity smart contracts.',
      'Orchestrating eight local containers reliably during development and demo resets.',
      'Mapping on-chain transaction events cleanly back into relational PostgreSQL views.',
    ],
    futurePlans: [
      'Replace mocked IPFS and AI-analysis modules with live pinning and verified inference services.',
      'Expand Hardhat unit tests to cover adversarial dispute and timeout edge cases.',
      'Add wallet-less onboarding or account abstraction for non-crypto-native users.',
    ],
    accentTheme: 'zinc',
    motif: 'blocks',
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
