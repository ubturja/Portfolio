interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
}

export function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
  return (
    <div className="mb-6">
      <div className="flex items-center gap-2 font-mono text-[11px] font-medium tracking-widest text-zinc-500 uppercase dark:text-zinc-400">
        <span className="h-1.5 w-1.5 rounded-full bg-teal-600 dark:bg-emerald-400" />
        <span>{eyebrow}</span>
      </div>
      <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-zinc-950 sm:text-[26px] dark:text-zinc-50">
        {title}
      </h2>
      {description && (
        <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
          {description}
        </p>
      )}
    </div>
  );
}
