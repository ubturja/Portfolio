'use client';

import { BLOG_POSTS } from '@/data/blogs';
import { ArrowRight, BookOpen, Calendar, Clock } from 'lucide-react';
import { motion } from 'motion/react';
import Link from 'next/link';
import { SectionHeading } from './SectionHeading';

export function BlogSection() {
  return (
    <motion.section
      id="blog"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45 }}
      className="scroll-mt-28"
    >
      <SectionHeading
        eyebrow="Blog & Stories"
        title="Real-life notes & drafts"
        description="Two structured story layouts with dedicated reader pages — ready to swap in your final personal drafts anytime."
      />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {BLOG_POSTS.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="surface-card group flex flex-col justify-between rounded-2xl p-5 transition hover:-translate-y-0.5 hover:border-black/20 dark:hover:border-white/20"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-md border border-black/10 bg-black/[0.02] px-2 py-0.5 font-mono text-[10px] font-medium text-zinc-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300">
                  <BookOpen className="h-3 w-3 text-teal-600 dark:text-emerald-400" />
                  {post.category}
                </span>
                {post.isDraftPlaceholder && (
                  <span className="rounded-md border border-amber-500/25 bg-amber-500/10 px-2 py-0.5 font-mono text-[10px] text-amber-700 dark:text-amber-300">
                    Placeholder Draft
                  </span>
                )}
              </div>

              <h3 className="mt-3 font-display text-lg font-semibold leading-snug text-zinc-950 transition group-hover:text-teal-700 dark:text-zinc-50 dark:group-hover:text-emerald-400">
                {post.title}
              </h3>

              <p className="mt-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                {post.excerpt}
              </p>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-black/[0.07] pt-3.5 text-[11px] text-zinc-500 dark:border-white/[0.08] dark:text-zinc-400">
              <div className="flex items-center gap-3 font-mono">
                <span className="inline-flex items-center gap-1">
                  <Calendar className="h-3 w-3" />
                  {post.date}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {post.readTime}
                </span>
              </div>
              <span className="inline-flex items-center gap-1 font-medium text-zinc-900 dark:text-zinc-100">
                Read
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </motion.section>
  );
}
