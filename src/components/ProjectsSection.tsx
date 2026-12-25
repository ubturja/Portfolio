'use client';

import { PROJECTS } from '@/data/projects';
import { ArrowRight, Github } from 'lucide-react';
import { motion } from 'motion/react';
import Link from 'next/link';
import { useState } from 'react';
import { ProjectArtwork } from './ProjectArtwork';
import { SectionHeading } from './SectionHeading';

const FILTERS = ['All', 'AI / ML & Web3', 'Robotics Simulation', 'Computer Vision', 'Forecasting & IoT', 'Web3 Prototype'];

export function ProjectsSection() {
  const [filter, setFilter] = useState('All');

  const visibleProjects = filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <motion.section
      id="projects"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.45 }}
      className="scroll-mt-28"
    >
      <SectionHeading
        eyebrow="Selected Work"
        title="Projects & research prototypes"
        description="Pulled directly from my GitHub and academic CV. Click View More / Details for architecture notes, challenges, and future plans."
      />

      <div className="no-scrollbar mb-5 flex gap-1.5 overflow-x-auto pb-1">
        {FILTERS.map((item) => {
          const active = item === filter;
          return (
            <button
              key={item}
              type="button"
              onClick={() => setFilter(item)}
              className={`shrink-0 rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                active
                  ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950'
                  : 'border border-black/10 bg-black/[0.02] text-zinc-600 hover:bg-black/[0.06] dark:border-white/10 dark:bg-white/[0.03] dark:text-zinc-400 dark:hover:bg-white/[0.08]'
              }`}
            >
              {item}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {visibleProjects.map((project, index) => (
          <motion.article
            key={project.slug}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.35, delay: index * 0.04 }}
            className="surface-card group flex flex-col overflow-hidden rounded-2xl transition hover:-translate-y-0.5 hover:border-black/20 dark:hover:border-white/20"
          >
            <ProjectArtwork project={project} className="h-36" />

            <div className="flex flex-1 flex-col p-5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-display text-lg font-semibold text-zinc-950 dark:text-zinc-50">
                    {project.name}
                  </h3>
                  <p className="mt-0.5 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                    {project.subtitle}
                  </p>
                </div>
                <span className="shrink-0 rounded-md border border-black/10 bg-black/[0.02] px-2 py-0.5 font-mono text-[10px] text-zinc-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-400">
                  {project.status}
                </span>
              </div>

              <p className="mt-3 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                {project.brief}
              </p>

              <div className="mt-3.5 flex flex-wrap gap-1.5">
                {project.techStack.slice(0, 5).map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-black/[0.08] bg-zinc-50 px-2 py-0.5 font-mono text-[10px] text-zinc-600 dark:border-white/[0.08] dark:bg-zinc-900 dark:text-zinc-400"
                  >
                    {tech}
                  </span>
                ))}
                {project.techStack.length > 5 && (
                  <span className="rounded-md px-1.5 py-0.5 font-mono text-[10px] text-zinc-400">
                    +{project.techStack.length - 5}
                  </span>
                )}
              </div>

              <div className="mt-5 flex items-center justify-between gap-2 border-t border-black/[0.07] pt-3.5 dark:border-white/[0.08]">
                <Link
                  href={`/projects/${project.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-300"
                >
                  View More / Details
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </Link>

                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${project.name} GitHub repository`}
                  className="inline-flex items-center gap-1 rounded-lg border border-black/10 px-2.5 py-1.5 text-xs font-medium text-zinc-600 transition hover:bg-black/[0.05] hover:text-zinc-950 dark:border-white/10 dark:text-zinc-400 dark:hover:bg-white/[0.08] dark:hover:text-zinc-100"
                >
                  <Github className="h-3.5 w-3.5" />
                  Repo
                </a>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </motion.section>
  );
}
