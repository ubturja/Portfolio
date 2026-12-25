'use client';

import { SITE_CONFIG } from '@/data/portfolio';
import { ArrowUp, Github, Instagram, Linkedin, Mail } from 'lucide-react';
import Link from 'next/link';

export function Footer() {
  return (
    <footer className="relative z-10 mt-12 border-t border-black/10 dark:border-white/10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-display text-sm font-semibold">{SITE_CONFIG.name}</p>
          <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
            {SITE_CONFIG.designation} · {SITE_CONFIG.location}
          </p>
          <p className="mt-2 font-mono text-[11px] text-zinc-400">
            © {new Date().getFullYear()} {SITE_CONFIG.name}. Built with Next.js & Tailwind CSS.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1.5">
            <a
              href={SITE_CONFIG.githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-black/10 text-zinc-600 transition hover:bg-black/5 hover:text-zinc-950 dark:border-white/10 dark:text-zinc-400 dark:hover:bg-white/10 dark:hover:text-white"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={SITE_CONFIG.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-black/10 text-zinc-600 transition hover:bg-black/5 hover:text-zinc-950 dark:border-white/10 dark:text-zinc-400 dark:hover:bg-white/10 dark:hover:text-white"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={SITE_CONFIG.instagramUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-black/10 text-zinc-600 transition hover:bg-black/5 hover:text-zinc-950 dark:border-white/10 dark:text-zinc-400 dark:hover:bg-white/10 dark:hover:text-white"
            >
              <Instagram className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              aria-label="Email"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-black/10 text-zinc-600 transition hover:bg-black/5 hover:text-zinc-950 dark:border-white/10 dark:text-zinc-400 dark:hover:bg-white/10 dark:hover:text-white"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>

          <Link
            href="/#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-black/10 px-3 py-1.5 text-xs font-medium text-zinc-600 transition hover:bg-black/5 dark:border-white/10 dark:text-zinc-300 dark:hover:bg-white/10"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            Top
          </Link>
        </div>
      </div>
    </footer>
  );
}
