import { ProjectArtwork } from '@/components/ProjectArtwork';
import { getProjectBySlug, PROJECTS } from '@/data/projects';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Github,
  Layers,
  Sparkles,
} from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: 'Project Not Found' };
  return {
    title: `${project.name} — Upanta Baidya`,
    description: project.brief,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const currentIdx = PROJECTS.findIndex((p) => p.slug === slug);
  const nextProject = PROJECTS[(currentIdx + 1) % PROJECTS.length];

  return (
    <div className="mx-auto max-w-4xl px-4 pt-24 pb-16 sm:px-6 sm:pt-28">
      <Link
        href="/#projects"
        className="inline-flex items-center gap-1.5 rounded-lg border border-black/10 bg-white/70 px-3 py-1.5 text-xs font-medium text-zinc-700 backdrop-blur-sm transition hover:bg-black/5 dark:border-white/10 dark:bg-zinc-900/70 dark:text-zinc-300 dark:hover:bg-white/10"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Projects
      </Link>

      <article className="surface-card mt-6 overflow-hidden rounded-3xl">
        <ProjectArtwork project={project} className="h-52 sm:h-64" />

        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-md border border-black/10 bg-black/[0.03] px-2.5 py-0.5 font-mono text-[11px] font-medium text-zinc-700 dark:border-white/10 dark:bg-white/[0.05] dark:text-zinc-300">
              {project.status}
            </span>
            <span className="rounded-md border border-teal-600/20 bg-teal-600/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-teal-700 dark:border-emerald-400/25 dark:bg-emerald-400/10 dark:text-emerald-300">
              {project.primaryMetric}
            </span>
          </div>

          <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-zinc-50">
            {project.name}
          </h1>
          <p className="mt-2 text-base text-zinc-600 dark:text-zinc-400">{project.subtitle}</p>

          {/* Action Buttons */}
          <div className="mt-6 flex flex-wrap gap-3">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-inner-shadow inline-flex items-center gap-2 rounded-xl bg-zinc-950 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200"
              >
                Live Project
                <ArrowUpRight className="h-4 w-4" />
              </a>
            ) : (
              <span className="inline-flex items-center gap-2 rounded-xl border border-black/10 bg-zinc-100 px-4 py-2.5 text-xs font-medium text-zinc-600 dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-400">
                Live Link: {project.liveLabel || 'Not publicly hosted'}
              </span>
            )}

            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-black/15 bg-white px-4 py-2.5 text-sm font-medium text-zinc-900 transition hover:bg-zinc-50 dark:border-white/15 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800"
            >
              <Github className="h-4 w-4" />
              GitHub Repository (Client)
            </a>
          </div>

          {/* Description */}
          <section className="mt-8 border-t border-black/10 pt-6 dark:border-white/10">
            <h2 className="font-display text-lg font-semibold text-zinc-950 dark:text-zinc-50">
              Brief Description
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-zinc-700 sm:text-[15px] dark:text-zinc-300">
              {project.description}
            </p>
          </section>

          {/* Main Technology Stack */}
          <section className="mt-8 border-t border-black/10 pt-6 dark:border-white/10">
            <div className="flex items-center gap-2">
              <Layers className="h-4 w-4 text-teal-600 dark:text-emerald-400" />
              <h2 className="font-display text-lg font-semibold text-zinc-950 dark:text-zinc-50">
                Main Technology Stack
              </h2>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-black/10 bg-zinc-50 px-3 py-1 font-mono text-xs text-zinc-700 dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>

          {/* Highlights */}
          <section className="mt-8 border-t border-black/10 pt-6 dark:border-white/10">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-teal-600 dark:text-emerald-400" />
              <h2 className="font-display text-lg font-semibold text-zinc-950 dark:text-zinc-50">
                Key Highlights & Results
              </h2>
            </div>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
              {project.highlights.map((item, i) => (
                <li key={i} className="flex gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-600 dark:bg-emerald-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Challenges & Future Plans */}
          <div className="mt-8 grid grid-cols-1 gap-4 border-t border-black/10 pt-6 md:grid-cols-2 dark:border-white/10">
            <section className="rounded-2xl border border-black/[0.07] bg-zinc-50/70 p-5 dark:border-white/[0.08] dark:bg-zinc-900/50">
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                <h2 className="font-display text-base font-semibold text-zinc-950 dark:text-zinc-50">
                  Challenges Faced
                </h2>
              </div>
              <ul className="mt-3 space-y-2 text-xs leading-relaxed text-zinc-600 sm:text-sm dark:text-zinc-400">
                {project.challenges.map((c, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-2xl border border-black/[0.07] bg-zinc-50/70 p-5 dark:border-white/[0.08] dark:bg-zinc-900/50">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-teal-600 dark:text-emerald-400" />
                <h2 className="font-display text-base font-semibold text-zinc-950 dark:text-zinc-50">
                  Future Plans & Improvements
                </h2>
              </div>
              <ul className="mt-3 space-y-2 text-xs leading-relaxed text-zinc-600 sm:text-sm dark:text-zinc-400">
                {project.futurePlans.map((p, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-600 dark:bg-emerald-400" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </article>

      {/* Next Project Link */}
      <div className="mt-6 flex justify-end">
        <Link
          href={`/projects/${nextProject.slug}`}
          className="surface-card group inline-flex items-center gap-3 rounded-2xl px-5 py-3.5 transition hover:-translate-y-0.5"
        >
          <div className="text-right">
            <p className="font-mono text-[10px] text-zinc-400 uppercase">Next Project</p>
            <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              {nextProject.name}
            </p>
          </div>
          <ArrowRight className="h-4 w-4 text-zinc-500 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>
    </div>
  );
}
