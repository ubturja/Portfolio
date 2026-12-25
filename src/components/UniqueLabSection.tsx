'use client';

import {
  ARCHITECTURE_FLOWS,
  DESK_SETUP,
  NOW_ITEMS,
  PUBLICATION,
  SITE_CONFIG,
} from '@/data/portfolio';
import {
  ArrowRight,
  GitBranch,
  Github,
  Laptop,
  Layers,
  Radar,
  Terminal as TerminalIcon,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { SectionHeading } from './SectionHeading';

interface TerminalEntry {
  command: string;
  output: string[];
}

interface GithubSnapshot {
  publicRepos: number;
  followers: number;
  following: number;
  topLanguages: { name: string; count: number; pct: number }[];
  live: boolean;
}

const FALLBACK_GH: GithubSnapshot = {
  publicRepos: 65,
  followers: 4,
  following: 10,
  topLanguages: [
    { name: 'Python', count: 8, pct: 38 },
    { name: 'TypeScript', count: 5, pct: 24 },
    { name: 'PHP', count: 2, pct: 10 },
    { name: 'JavaScript', count: 2, pct: 10 },
    { name: 'Kotlin / Java / Jupyter', count: 4, pct: 18 },
  ],
  live: false,
};

// Deterministic contribution matrix for clean static visual polish (52x7 -> compact 26x7)
function buildContributionGrid(): number[][] {
  const cols = 26;
  const rows = 7;
  const grid: number[][] = [];
  for (let c = 0; c < cols; c++) {
    const col: number[] = [];
    for (let r = 0; r < rows; r++) {
      const seed = (c * 17 + r * 31 + (c % 5) * 13) % 19;
      if (seed < 5) col.push(0);
      else if (seed < 10) col.push(1);
      else if (seed < 14) col.push(2);
      else if (seed < 17) col.push(3);
      else col.push(4);
    }
    grid.push(col);
  }
  return grid;
}

const CONTRIB_GRID = buildContributionGrid();
const CONTRIB_LEVELS = [
  'bg-zinc-200/70 dark:bg-zinc-800/80',
  'bg-teal-200 dark:bg-emerald-950',
  'bg-teal-400 dark:bg-emerald-800',
  'bg-teal-600 dark:bg-emerald-600',
  'bg-teal-800 dark:bg-emerald-400',
];

export function UniqueLabSection() {
  // 1. Live Terminal State
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<TerminalEntry[]>([
    {
      command: 'whoami',
      output: [
        `${SITE_CONFIG.name} — ${SITE_CONFIG.designation}`,
        `Based in ${SITE_CONFIG.location}. Type "help" to explore commands.`,
      ],
    },
  ]);
  const terminalEndRef = useRef<HTMLDivElement>(null);

  // 2. GitHub Activity State
  const [gh, setGh] = useState<GithubSnapshot>(FALLBACK_GH);

  // 3. Architecture Flow State
  const [activeFlowId, setActiveFlowId] = useState(ARCHITECTURE_FLOWS[0].id);
  const activeFlow =
    ARCHITECTURE_FLOWS.find((f) => f.id === activeFlowId) || ARCHITECTURE_FLOWS[0];

  useEffect(() => {
    let cancelled = false;
    async function loadGithub() {
      try {
        const [uRes, rRes] = await Promise.all([
          fetch(`https://api.github.com/users/${SITE_CONFIG.githubUsername}`),
          fetch(`https://api.github.com/users/${SITE_CONFIG.githubUsername}/repos?per_page=100`),
        ]);
        if (!uRes.ok || !rRes.ok) return;
        const user = await uRes.json();
        const repos: Array<{ fork: boolean; language: string | null }> = await rRes.json();
        const own = repos.filter((r) => !r.fork && r.language);
        const counts = new Map<string, number>();
        own.forEach((r) => {
          if (r.language) counts.set(r.language, (counts.get(r.language) || 0) + 1);
        });
        const sorted = Array.from(counts.entries())
          .sort((a, b) => b[1] - a[1])
          .slice(0, 5);
        const total = sorted.reduce((s, [, c]) => s + c, 0) || 1;
        if (!cancelled) {
          setGh({
            publicRepos: user.public_repos ?? FALLBACK_GH.publicRepos,
            followers: user.followers ?? FALLBACK_GH.followers,
            following: user.following ?? FALLBACK_GH.following,
            topLanguages: sorted.map(([name, count]) => ({
              name,
              count,
              pct: Math.round((count / total) * 100),
            })),
            live: true,
          });
        }
      } catch {
        // Fallback snapshot already active
      }
    }
    loadGithub();
    return () => {
      cancelled = true;
    };
  }, []);

  const runCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === 'clear') {
      setHistory([]);
      setInput('');
      return;
    }

    let output: string[];
    switch (cmd) {
      case 'help':
        output = [
          'Available commands:',
          '  whoami      — short intro',
          '  now         — current focus & learning roadmap',
          '  skills      — core stack summary',
          '  projects    — featured repositories',
          '  pub         — peer-reviewed publication',
          '  hobbies     — outside of coding',
          '  contact     — email, phone & WhatsApp',
          '  clear       — clear terminal history',
        ];
        break;
      case 'whoami':
        output = [
          `${SITE_CONFIG.name} (@${SITE_CONFIG.handle})`,
          'Started with competitive programming → now building AI/ML, robot learning sims & full-stack apps.',
        ];
        break;
      case 'now':
        output = NOW_ITEMS.map((i) => `[${i.status}] ${i.title}`);
        break;
      case 'skills':
        output = [
          'Languages : Python, TypeScript, JS, SQL, PHP, C++, Java, Solidity',
          'AI / Sim  : PyTorch, Flower, Opacus, YOLOv8, OpenCV, Grad-CAM, PyBullet',
          'Web / Dev : Next.js, React, FastAPI, Laravel, Node.js, PostgreSQL, Docker',
        ];
        break;
      case 'projects':
        output = [
          '1. MedMarket — Federated Learning + Blockchain (FYP)',
          '2. cooperative_transport_sim — Two-Robot PyBullet Sim',
          '3. Detect-Skin-Cancer — Multimodal EfficientNet-B3 + Grad-CAM',
          '4. AgriSight | 5. AirFlow | 6. FarmMate',
        ];
        break;
      case 'pub':
        output = [
          `Title : ${PUBLICATION.title}`,
          `Venue : ${PUBLICATION.venue} (${PUBLICATION.badge})`,
          `DOI   : ${PUBLICATION.doi}`,
        ];
        break;
      case 'hobbies':
        output = [
          'Photography (@__tuwurjo__ on Instagram), Playing Music, Football, Anime.',
        ];
        break;
      case 'contact':
        output = [
          `Email    : ${SITE_CONFIG.email}`,
          `Phone    : ${SITE_CONFIG.phone} (phone only)`,
          `WhatsApp : ${SITE_CONFIG.whatsapp}`,
        ];
        break;
      default:
        output = [`Command not found: "${cmd}". Try typing "help".`];
    }

    setHistory((prev) => [...prev.slice(-8), { command: raw, output }]);
    setInput('');
    setTimeout(() => {
      terminalEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 30);
  };

  return (
    <motion.section
      id="lab"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.45 }}
      className="scroll-mt-28 space-y-5"
    >
      <SectionHeading
        eyebrow="Interactive Lab · Unique Section"
        title="Live terminal, GitHub bento, architecture & setup"
        description="Three interactive slices that go beyond a static CV — explore what I am building now, inspect how my systems fit together, or poke around the CLI."
      />

      {/* 1. Now + Live Terminal */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="surface-card rounded-2xl p-5 lg:col-span-5">
          <div className="mb-3 flex items-center gap-2 font-mono text-[11px] font-medium text-zinc-500 uppercase dark:text-zinc-400">
            <Radar className="h-3.5 w-3.5 text-teal-600 dark:text-emerald-400" />
            <span>Now / Roadmap</span>
          </div>
          <div className="space-y-3">
            {NOW_ITEMS.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-black/[0.06] bg-zinc-50/70 p-3 dark:border-white/[0.07] dark:bg-zinc-900/50"
              >
                <span className="rounded bg-zinc-900 px-1.5 py-0.5 font-mono text-[9px] font-semibold tracking-wider text-white uppercase dark:bg-zinc-100 dark:text-zinc-950">
                  {item.status}
                </span>
                <p className="mt-1.5 text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                  {item.title}
                </p>
                <p className="mt-0.5 text-[11px] leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col overflow-hidden rounded-2xl border border-black/15 bg-zinc-950 text-zinc-100 shadow-sm lg:col-span-7 dark:border-white/10">
          <div className="flex items-center justify-between border-b border-white/10 bg-zinc-900/90 px-4 py-2.5">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
              <span className="ml-2 inline-flex items-center gap-1.5 font-mono text-[11px] text-zinc-400">
                <TerminalIcon className="h-3.5 w-3.5" />
                upanta@portfolio:~
              </span>
            </div>
            <div className="flex gap-1">
              {['help', 'now', 'projects', 'contact'].map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => runCommand(chip)}
                  className="hidden rounded border border-white/10 bg-white/5 px-1.5 py-0.5 font-mono text-[10px] text-zinc-300 transition hover:bg-white/15 sm:inline-block"
                >
                  {chip}
                </button>
              ))}
            </div>
          </div>

          <div className="h-72 flex-1 space-y-3 overflow-y-auto p-4 font-mono text-xs">
            {history.map((entry, idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex items-center gap-2 text-emerald-400">
                  <span>$</span>
                  <span className="text-zinc-100">{entry.command}</span>
                </div>
                {entry.output.map((line, lineIdx) => (
                  <p key={lineIdx} className="pl-4 leading-relaxed text-zinc-400">
                    {line}
                  </p>
                ))}
              </div>
            ))}
            <div ref={terminalEndRef} />
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              runCommand(input);
            }}
            className="flex items-center gap-2 border-t border-white/10 bg-zinc-900/60 px-4 py-2.5 font-mono text-xs"
          >
            <span className="text-emerald-400">$</span>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder='Type "help", "now", "skills", "pub", or "clear"...'
              aria-label="Interactive terminal input"
              className="w-full bg-transparent text-zinc-100 outline-none placeholder:text-zinc-500"
            />
          </form>
        </div>
      </div>

      {/* 2. GitHub Activity Bento */}
      <div className="surface-card rounded-2xl p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-mono text-[11px] font-medium text-zinc-500 uppercase dark:text-zinc-400">
            <Github className="h-3.5 w-3.5 text-zinc-900 dark:text-zinc-100" />
            <span>GitHub Activity · @{SITE_CONFIG.githubUsername}</span>
          </div>
          <span className="rounded-md border border-black/10 px-2 py-0.5 font-mono text-[10px] text-zinc-500 dark:border-white/10 dark:text-zinc-400">
            {gh.live ? 'Live API Snapshot' : 'Cached Snapshot'}
          </span>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="grid grid-cols-3 gap-2.5 lg:col-span-5">
            <div className="rounded-xl border border-black/[0.06] bg-zinc-50/70 p-3 dark:border-white/[0.07] dark:bg-zinc-900/50">
              <p className="font-mono text-[10px] text-zinc-500 uppercase">Repos</p>
              <p className="mt-1 font-display text-2xl font-bold text-zinc-950 dark:text-zinc-50">
                {gh.publicRepos}
              </p>
            </div>
            <div className="rounded-xl border border-black/[0.06] bg-zinc-50/70 p-3 dark:border-white/[0.07] dark:bg-zinc-900/50">
              <p className="font-mono text-[10px] text-zinc-500 uppercase">Followers</p>
              <p className="mt-1 font-display text-2xl font-bold text-zinc-950 dark:text-zinc-50">
                {gh.followers}
              </p>
            </div>
            <div className="rounded-xl border border-black/[0.06] bg-zinc-50/70 p-3 dark:border-white/[0.07] dark:bg-zinc-900/50">
              <p className="font-mono text-[10px] text-zinc-500 uppercase">Following</p>
              <p className="mt-1 font-display text-2xl font-bold text-zinc-950 dark:text-zinc-50">
                {gh.following}
              </p>
            </div>

            <div className="col-span-3 rounded-xl border border-black/[0.06] bg-zinc-50/70 p-3 dark:border-white/[0.07] dark:bg-zinc-900/50">
              <p className="mb-2 font-mono text-[10px] text-zinc-500 uppercase">
                Non-Fork Language Mix
              </p>
              <div className="flex h-2 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
                {gh.topLanguages.map((lang, idx) => (
                  <div
                    key={lang.name}
                    style={{ width: `${lang.pct}%` }}
                    className={
                      [
                        'bg-teal-600 dark:bg-emerald-400',
                        'bg-zinc-800 dark:bg-zinc-200',
                        'bg-sky-500 dark:bg-sky-400',
                        'bg-amber-500 dark:bg-amber-400',
                        'bg-zinc-400 dark:bg-zinc-600',
                      ][idx % 5]
                    }
                    title={`${lang.name}: ${lang.pct}%`}
                  />
                ))}
              </div>
              <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[10px] text-zinc-600 dark:text-zinc-400">
                {gh.topLanguages.map((lang) => (
                  <span key={lang.name}>
                    {lang.name} {lang.pct}%
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-black/[0.06] bg-zinc-50/70 p-4 lg:col-span-7 dark:border-white/[0.07] dark:bg-zinc-900/50">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-zinc-500 uppercase">
                <GitBranch className="h-3.5 w-3.5" />
                Contribution Rhythm Preview
              </span>
              <a
                href={SITE_CONFIG.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="font-mono text-[10px] font-medium text-teal-700 hover:underline dark:text-emerald-400"
              >
                View profile →
              </a>
            </div>
            <div className="no-scrollbar mt-3 overflow-x-auto">
              <div className="inline-grid grid-flow-col gap-1">
                {CONTRIB_GRID.map((col, cIdx) => (
                  <div key={cIdx} className="grid grid-rows-7 gap-1">
                    {col.map((level, rIdx) => (
                      <span
                        key={`${cIdx}-${rIdx}`}
                        className={`h-3 w-3 rounded-[3px] ${CONTRIB_LEVELS[level]}`}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-3 flex items-center justify-between font-mono text-[10px] text-zinc-400">
              <span>Stylized grid preview</span>
              <div className="flex items-center gap-1">
                <span>Less</span>
                {CONTRIB_LEVELS.map((cls, i) => (
                  <span key={i} className={`h-2.5 w-2.5 rounded-[2px] ${cls}`} />
                ))}
                <span>More</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Architecture Walkthrough + Desk Setup */}
      <div className="surface-card rounded-2xl p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-mono text-[11px] font-medium text-zinc-500 uppercase dark:text-zinc-400">
            <Layers className="h-3.5 w-3.5 text-teal-600 dark:text-emerald-400" />
            <span>Interactive Architecture Walkthrough</span>
          </div>
          <div className="no-scrollbar flex gap-1.5 overflow-x-auto">
            {ARCHITECTURE_FLOWS.map((flow) => (
              <button
                key={flow.id}
                type="button"
                onClick={() => setActiveFlowId(flow.id)}
                className={`shrink-0 rounded-lg px-2.5 py-1 text-[11px] font-medium transition ${
                  activeFlowId === flow.id
                    ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950'
                    : 'border border-black/10 text-zinc-600 hover:bg-black/[0.05] dark:border-white/10 dark:text-zinc-400 dark:hover:bg-white/[0.08]'
                }`}
              >
                {flow.title}
              </button>
            ))}
          </div>
        </div>

        <p className="mt-2 text-xs text-zinc-600 dark:text-zinc-400">{activeFlow.subtitle}</p>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {activeFlow.steps.map((step, idx) => (
            <div
              key={step.stage}
              className="relative rounded-xl border border-black/[0.07] bg-zinc-50/70 p-3.5 dark:border-white/[0.08] dark:bg-zinc-900/50"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] font-bold text-teal-700 dark:text-emerald-400">
                  STEP {step.stage}
                </span>
                {idx < activeFlow.steps.length - 1 && (
                  <ArrowRight className="hidden h-3.5 w-3.5 text-zinc-400 lg:block" />
                )}
              </div>
              <h4 className="mt-1.5 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                {step.label}
              </h4>
              <p className="mt-0.5 font-mono text-[10px] text-zinc-500 dark:text-zinc-400">
                {step.tech}
              </p>
              <p className="mt-2 text-[11px] leading-relaxed text-zinc-600 dark:text-zinc-400">
                {step.detail}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Uses / Desk Setup */}
      <div className="surface-card rounded-2xl p-5">
        <div className="mb-3.5 flex items-center gap-2 font-mono text-[11px] font-medium text-zinc-500 uppercase dark:text-zinc-400">
          <Laptop className="h-3.5 w-3.5 text-teal-600 dark:text-emerald-400" />
          <span>Uses & Workspace Setup</span>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {DESK_SETUP.map((group) => (
            <div
              key={group.category}
              className="rounded-xl border border-black/[0.06] bg-zinc-50/70 p-3.5 dark:border-white/[0.07] dark:bg-zinc-900/50"
            >
              <h4 className="font-mono text-[10px] font-semibold tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
                {group.category}
              </h4>
              <ul className="mt-2.5 space-y-2">
                {group.items.map((item) => (
                  <li key={item.name} className="text-xs">
                    <span className="font-medium text-zinc-900 dark:text-zinc-100">{item.name}</span>
                    <span className="ml-1.5 text-[11px] text-zinc-500 dark:text-zinc-400">
                      — {item.detail}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
