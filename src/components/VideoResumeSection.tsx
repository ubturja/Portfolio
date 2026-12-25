'use client';

import { VIDEO_RESUME_CHAPTERS } from '@/data/portfolio';
import { Clock, Play, Sparkles, Video } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { SectionHeading } from './SectionHeading';

export function VideoResumeSection() {
  const [activeChapter, setActiveChapter] = useState(VIDEO_RESUME_CHAPTERS[0]);
  const [showNotice, setShowNotice] = useState(false);

  return (
    <motion.section
      id="video-resume"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45 }}
      className="scroll-mt-28"
    >
      <SectionHeading
        eyebrow="Video Resume"
        title="Two-minute introduction (coming soon)"
        description="A dedicated slot ready for my recorded video resume covering my designation, 30-second journey, what I've learned, and what I'm exploring next."
      />

      <div className="surface-card overflow-hidden rounded-2xl">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Player Placeholder */}
          <div className="relative flex min-h-[260px] flex-col justify-between bg-zinc-950 p-6 text-zinc-100 lg:col-span-7">
            <div className="dot-grid pointer-events-none absolute inset-0 opacity-20" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

            <div className="relative z-10 flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-2.5 py-1 font-mono text-[10px] tracking-wide uppercase backdrop-blur-sm">
                <Video className="h-3 w-3 text-emerald-400" />
                Placeholder Player
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-black/40 px-2.5 py-1 font-mono text-[10px] text-zinc-300">
                <Clock className="h-3 w-3" />
                01:55 max
              </span>
            </div>

            <div className="relative z-10 my-6 flex flex-col items-center text-center">
              <button
                type="button"
                onClick={() => setShowNotice(true)}
                aria-label="Play video resume placeholder"
                className="group inline-flex h-16 w-16 items-center justify-center rounded-full border border-white/25 bg-white/10 backdrop-blur-md transition hover:scale-105 hover:bg-white/20"
              >
                <Play className="ml-0.5 h-6 w-6 fill-white text-white transition group-hover:scale-105" />
              </button>
              <p className="mt-4 font-display text-base font-semibold">{activeChapter.title}</p>
              <p className="mt-1 max-w-md text-xs leading-relaxed text-zinc-300">
                {activeChapter.summary}
              </p>
              {showNotice && (
                <p className="mt-3 rounded-lg border border-emerald-400/25 bg-emerald-400/10 px-3 py-1.5 font-mono text-[11px] text-emerald-300">
                  Video resume will be embedded here once recorded. Chapters on the right preview the exact script structure.
                </p>
              )}
            </div>

            <div className="relative z-10">
              <div className="mb-1.5 flex items-center justify-between font-mono text-[10px] text-zinc-400">
                <span>{activeChapter.time}</span>
                <span>01:55</span>
              </div>
              <div className="grid grid-cols-4 gap-1">
                {VIDEO_RESUME_CHAPTERS.map((ch) => (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => setActiveChapter(ch)}
                    aria-label={`Jump to chapter ${ch.title}`}
                    className={`h-1.5 rounded-full transition ${
                      activeChapter.id === ch.id ? 'bg-emerald-400' : 'bg-white/20 hover:bg-white/40'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Chapter Script Breakdown */}
          <div className="flex flex-col justify-between p-5 lg:col-span-5">
            <div>
              <div className="mb-3 flex items-center gap-1.5 font-mono text-[11px] font-medium text-zinc-500 uppercase dark:text-zinc-400">
                <Sparkles className="h-3.5 w-3.5 text-teal-600 dark:text-emerald-400" />
                <span>Planned Chapters</span>
              </div>
              <div className="space-y-2">
                {VIDEO_RESUME_CHAPTERS.map((chapter) => {
                  const active = activeChapter.id === chapter.id;
                  return (
                    <button
                      key={chapter.id}
                      type="button"
                      onClick={() => {
                        setActiveChapter(chapter);
                        setShowNotice(false);
                      }}
                      className={`w-full rounded-xl border p-3 text-left transition ${
                        active
                          ? 'border-teal-600/35 bg-teal-600/[0.06] dark:border-emerald-400/35 dark:bg-emerald-400/[0.08]'
                          : 'border-black/[0.07] bg-black/[0.015] hover:bg-black/[0.04] dark:border-white/[0.08] dark:bg-white/[0.02] dark:hover:bg-white/[0.05]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                          {chapter.title}
                        </span>
                        <span className="font-mono text-[10px] text-zinc-500 dark:text-zinc-400">
                          {chapter.time}
                        </span>
                      </div>
                      <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-zinc-600 dark:text-zinc-400">
                        {chapter.summary}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
