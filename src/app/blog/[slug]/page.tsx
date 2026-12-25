import { BLOG_POSTS, getBlogBySlug } from '@/data/blogs';
import { ArrowLeft, BookOpen, Calendar, Clock } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) return { title: 'Post Not Found' };
  return {
    title: `${post.title} — Upanta Baidya`,
    description: post.excerpt,
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) notFound();

  return (
    <div className="mx-auto max-w-3xl px-4 pt-24 pb-16 sm:px-6 sm:pt-28">
      <Link
        href="/#blog"
        className="inline-flex items-center gap-1.5 rounded-lg border border-black/10 bg-white/70 px-3 py-1.5 text-xs font-medium text-zinc-700 backdrop-blur-sm transition hover:bg-black/5 dark:border-white/10 dark:bg-zinc-900/70 dark:text-zinc-300 dark:hover:bg-white/10"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Stories
      </Link>

      <article className="surface-card mt-6 rounded-3xl p-6 sm:p-10">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-md border border-black/10 bg-black/[0.03] px-2.5 py-0.5 font-mono text-[11px] font-medium text-zinc-600 dark:border-white/10 dark:bg-white/[0.05] dark:text-zinc-300">
            <BookOpen className="h-3 w-3 text-teal-600 dark:text-emerald-400" />
            {post.category}
          </span>
          {post.isDraftPlaceholder && (
            <span className="rounded-md border border-amber-500/25 bg-amber-500/10 px-2.5 py-0.5 font-mono text-[11px] text-amber-700 dark:text-amber-300">
              Placeholder Story Layout — Editable in src/data/blogs.ts
            </span>
          )}
        </div>

        <h1 className="mt-4 font-display text-2xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-zinc-50">
          {post.title}
        </h1>
        <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400">
          {post.subtitle}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-4 border-b border-black/10 pb-5 font-mono text-xs text-zinc-500 dark:border-white/10 dark:text-zinc-400">
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5" />
            {post.date}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5" />
            {post.readTime}
          </span>
        </div>

        <div className="mt-8 space-y-8">
          {post.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="font-display text-xl font-semibold text-zinc-950 dark:text-zinc-50">
                {section.heading}
              </h2>
              <div className="mt-3 space-y-4 text-sm leading-7 text-zinc-700 sm:text-[15px] dark:text-zinc-300">
                {section.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
              {section.callout && (
                <div className="mt-4 rounded-xl border border-teal-600/20 bg-teal-600/[0.06] p-4 text-xs leading-relaxed text-teal-900 dark:border-emerald-400/25 dark:bg-emerald-400/[0.08] dark:text-emerald-200">
                  {section.callout}
                </div>
              )}
            </section>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap gap-2 border-t border-black/10 pt-5 dark:border-white/10">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-lg border border-black/10 bg-zinc-50 px-2.5 py-1 font-mono text-[11px] text-zinc-600 dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-400"
            >
              #{tag}
            </span>
          ))}
        </div>
      </article>
    </div>
  );
}
