import type { ProjectItem } from '@/data/projects';

const ACCENT_MAP: Record<ProjectItem['accentTheme'], { bg: string; stroke: string; badge: string }> = {
  emerald: {
    bg: 'from-emerald-500/15 via-teal-500/5 to-transparent dark:from-emerald-500/20 dark:via-teal-500/5',
    stroke: 'text-emerald-600 dark:text-emerald-400',
    badge: 'border-emerald-600/20 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300',
  },
  sky: {
    bg: 'from-sky-500/15 via-cyan-500/5 to-transparent dark:from-sky-500/20 dark:via-cyan-500/5',
    stroke: 'text-sky-600 dark:text-sky-400',
    badge: 'border-sky-600/20 bg-sky-500/10 text-sky-700 dark:text-sky-300',
  },
  amber: {
    bg: 'from-amber-500/15 via-orange-500/5 to-transparent dark:from-amber-500/20 dark:via-orange-500/5',
    stroke: 'text-amber-600 dark:text-amber-400',
    badge: 'border-amber-600/20 bg-amber-500/10 text-amber-700 dark:text-amber-300',
  },
  violet: {
    bg: 'from-violet-500/15 via-indigo-500/5 to-transparent dark:from-violet-500/20 dark:via-indigo-500/5',
    stroke: 'text-violet-600 dark:text-violet-400',
    badge: 'border-violet-600/20 bg-violet-500/10 text-violet-700 dark:text-violet-300',
  },
  rose: {
    bg: 'from-rose-500/15 via-pink-500/5 to-transparent dark:from-rose-500/20 dark:via-pink-500/5',
    stroke: 'text-rose-600 dark:text-rose-400',
    badge: 'border-rose-600/20 bg-rose-500/10 text-rose-700 dark:text-rose-300',
  },
  zinc: {
    bg: 'from-zinc-500/20 via-zinc-400/5 to-transparent dark:from-zinc-400/15 dark:via-zinc-500/5',
    stroke: 'text-zinc-700 dark:text-zinc-300',
    badge: 'border-zinc-500/20 bg-zinc-500/10 text-zinc-700 dark:text-zinc-300',
  },
};

export function ProjectArtwork({
  project,
  className = 'h-40',
}: {
  project: ProjectItem;
  className?: string;
}) {
  const accent = ACCENT_MAP[project.accentTheme];

  return (
    <div
      className={`relative w-full overflow-hidden border-b border-black/[0.07] bg-zinc-100/80 dark:border-white/[0.08] dark:bg-zinc-900/80 ${className}`}
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${accent.bg}`} />
      <div className="dot-grid absolute inset-0 opacity-60" />

      {/* Architectural SVG Motif */}
      <svg
        viewBox="0 0 360 180"
        className={`absolute inset-0 h-full w-full opacity-75 ${accent.stroke}`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {project.motif === 'network' && (
          <>
            <circle cx="180" cy="90" r="22" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4" />
            <circle cx="180" cy="90" r="8" fill="currentColor" fillOpacity="0.3" stroke="currentColor" strokeWidth="1.5" />
            {[
              [80, 48],
              [280, 48],
              [70, 132],
              [290, 132],
              [180, 26],
              [180, 154],
            ].map(([x, y], i) => (
              <g key={i}>
                <line x1="180" y1="90" x2={x} y2={y} stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.2" />
                <circle cx={x} cy={y} r="6" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="1.2" />
              </g>
            ))}
          </>
        )}
        {project.motif === 'robotics' && (
          <>
            <rect x="135" y="68" width="90" height="44" rx="6" fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="115" cy="90" r="16" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="245" cy="90" r="16" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="1.5" />
            <path d="M115 90 L135 90 M225 90 L245 90" stroke="currentColor" strokeWidth="2" />
            <path d="M180 68 L180 34 M172 42 L180 34 L188 42" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M85 134 C140 150, 220 150, 275 134" stroke="currentColor" strokeOpacity="0.4" strokeDasharray="5 5" strokeWidth="1.3" />
          </>
        )}
        {project.motif === 'vision' && (
          <>
            <rect x="122" y="34" width="116" height="112" rx="14" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="6 4" />
            <circle cx="180" cy="90" r="36" fill="currentColor" fillOpacity="0.12" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="180" cy="90" r="18" fill="currentColor" fillOpacity="0.22" stroke="currentColor" strokeWidth="1.2" />
            <path d="M90 90 H130 M230 90 H270 M180 20 V46 M180 134 V160" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.2" />
          </>
        )}
        {project.motif === 'grid' && (
          <>
            <rect x="92" y="36" width="84" height="58" rx="6" fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeWidth="1.4" />
            <rect x="188" y="62" width="76" height="82" rx="6" fill="currentColor" fillOpacity="0.15" stroke="currentColor" strokeWidth="1.4" />
            <rect x="114" y="106" width="58" height="36" rx="4" stroke="currentColor" strokeOpacity="0.55" strokeWidth="1.2" strokeDasharray="4 3" />
            <path d="M92 48 H108 M252 132 H264" stroke="currentColor" strokeWidth="2" />
          </>
        )}
        {project.motif === 'waves' && (
          <>
            {[0, 1, 2].map((i) => (
              <path
                key={i}
                d={`M20 ${74 + i * 20} C90 ${40 + i * 16}, 160 ${120 - i * 10}, 230 ${78 + i * 12} S310 ${56 + i * 14}, 340 ${86 + i * 14}`}
                stroke="currentColor"
                strokeOpacity={0.6 - i * 0.14}
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            ))}
            <circle cx="180" cy="88" r="46" stroke="currentColor" strokeOpacity="0.25" strokeDasharray="4 4" strokeWidth="1.2" />
          </>
        )}
        {project.motif === 'blocks' && (
          <>
            {[
              [84, 72],
              [144, 72],
              [204, 72],
              [264, 72],
            ].map(([x, y], i) => (
              <g key={i}>
                <rect x={x - 18} y={y - 18} width="36" height="36" rx="8" fill="currentColor" fillOpacity="0.12" stroke="currentColor" strokeWidth="1.4" />
                {i < 3 && (
                  <line x1={x + 18} y1={y} x2={x + 42} y2={y} stroke="currentColor" strokeWidth="1.4" strokeDasharray="3 3" />
                )}
              </g>
            ))}
            <path d="M84 114 H264" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1.2" />
          </>
        )}
      </svg>

      {/* Top Labels */}
      <div className="relative z-10 flex h-full flex-col justify-between p-4">
        <div className="flex items-center justify-between gap-2">
          <span className={`rounded-md border px-2 py-0.5 font-mono text-[10px] font-medium ${accent.badge}`}>
            {project.category}
          </span>
          <span className="font-mono text-[10px] text-zinc-500 dark:text-zinc-400">{project.year}</span>
        </div>

        <div className="flex items-end justify-between gap-2">
          <span className="rounded-md border border-black/10 bg-white/80 px-2 py-0.5 font-mono text-[10px] font-medium text-zinc-700 backdrop-blur-sm dark:border-white/10 dark:bg-zinc-950/75 dark:text-zinc-300">
            {project.primaryMetric}
          </span>
        </div>
      </div>
    </div>
  );
}
