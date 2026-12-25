'use client';

import { ABOUT, PUBLICATION } from '@/data/portfolio';
import { ArrowUpRight, BookMarked, Camera, Music, Trophy, Tv } from 'lucide-react';
import { motion } from 'motion/react';
import { SectionHeading } from './SectionHeading';

const HOBBY_ICONS: Record<string, React.ReactNode> = {
  Photography: <Camera className="h-4 w-4" />,
  'Playing Music': <Music className="h-4 w-4" />,
  Football: <Trophy className="h-4 w-4" />,
  Anime: <Tv className="h-4 w-4" />,
};

export function AboutSection() {
  return (
    <motion.section
      id="about"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45 }}
      className="scroll-mt-28"
    >
      <SectionHeading
        eyebrow="About Me"
        title="From math-like puzzles to intelligent systems"
        description="A glimpse into my journey, the problems I love working on, and what keeps me energized off the keyboard."
      />

      <div className="surface-card rounded-2xl p-5 sm:p-6">
        <div className="space-y-3.5 text-sm leading-relaxed text-zinc-700 sm:text-[15px] dark:text-zinc-300">
          {ABOUT.intro.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap gap-1.5 border-t border-black/10 pt-4 dark:border-white/10">
          {ABOUT.researchInterests.map((interest) => (
            <span
              key={interest}
              className="rounded-lg border border-black/10 bg-black/[0.025] px-2.5 py-1 font-mono text-[11px] text-zinc-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300"
            >
              {interest}
            </span>
          ))}
        </div>
      </div>

      {/* Hobbies */}
      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {ABOUT.hobbies.map((hobby) => (
          <div
            key={hobby.name}
            className="surface-card flex flex-col justify-between rounded-2xl p-4 transition hover:-translate-y-0.5"
          >
            <div className="flex items-start gap-3">
              <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-black/10 bg-black/[0.03] text-zinc-700 dark:border-white/10 dark:bg-white/[0.05] dark:text-zinc-200">
                {HOBBY_ICONS[hobby.name]}
              </span>
              <div>
                <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">{hobby.name}</h3>
                <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">{hobby.detail}</p>
              </div>
            </div>
            {hobby.link && (
              <a
                href={hobby.link}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex items-center gap-1 font-mono text-[11px] font-medium text-teal-700 transition hover:underline dark:text-emerald-400"
              >
                {hobby.linkLabel}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        ))}
      </div>

      {/* Featured Publication */}
      <div className="surface-card mt-4 rounded-2xl p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 font-mono text-[11px] font-medium text-teal-700 dark:text-emerald-400">
            <BookMarked className="h-4 w-4" />
            <span>{PUBLICATION.badge} · Peer-Reviewed Publication</span>
          </div>
          <span className="rounded-md border border-black/10 px-2 py-0.5 font-mono text-[10px] text-zinc-500 dark:border-white/10 dark:text-zinc-400">
            {PUBLICATION.published}
          </span>
        </div>

        <h3 className="mt-2.5 font-display text-base font-semibold leading-snug text-zinc-950 dark:text-zinc-50">
          {PUBLICATION.title}
        </h3>
        <p className="mt-1.5 text-xs text-zinc-600 dark:text-zinc-400">
          {PUBLICATION.authors} — <span className="italic">{PUBLICATION.venue}</span>
        </p>
        <p className="mt-2.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
          {PUBLICATION.summary}
        </p>
        <a
          href={PUBLICATION.doiUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-3 inline-flex items-center gap-1 font-mono text-[11px] font-medium text-zinc-900 underline-offset-4 hover:underline dark:text-zinc-100"
        >
          DOI: {PUBLICATION.doi}
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </motion.section>
  );
}
