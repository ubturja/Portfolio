'use client';

import { SITE_CONFIG } from '@/data/portfolio';
import { withBasePath } from '@/lib/utils';
import {
  ArrowUpRight,
  FileDown,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
} from 'lucide-react';
import { motion } from 'motion/react';
import Link from 'next/link';

const QUICK_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Background', href: '#background' },
  { label: 'Projects', href: '#projects' },
  { label: 'Video Resume', href: '#video-resume' },
  { label: 'Interactive Lab', href: '#lab' },
  { label: 'Blog', href: '#blog' },
  { label: 'Contact', href: '#contact' },
];

export function HeroSidebar() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="surface-card rounded-3xl p-5 sm:p-6"
    >
      <div className="flex flex-col items-start">
        <div className="relative h-24 w-24 overflow-hidden rounded-2xl border border-black/10 bg-zinc-100 shadow-sm sm:h-28 sm:w-28 dark:border-white/15 dark:bg-zinc-900">
          <img
            src={withBasePath(SITE_CONFIG.profileImage)}
            alt={SITE_CONFIG.name}
            className="h-full w-full object-cover object-top"
          />
        </div>

        <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-teal-700/20 bg-teal-600/10 px-2.5 py-1 text-[11px] font-medium text-teal-800 dark:border-emerald-400/20 dark:bg-emerald-400/10 dark:text-emerald-300">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal-500 opacity-60 dark:bg-emerald-400" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-teal-600 dark:bg-emerald-400" />
          </span>
          <span>{SITE_CONFIG.status}</span>
        </div>

        <h1 className="mt-3 font-display text-2xl font-bold tracking-tight text-zinc-950 sm:text-[27px] dark:text-zinc-50">
          {SITE_CONFIG.name}
        </h1>
        <p className="mt-1 text-xs font-medium text-zinc-700 dark:text-zinc-300">
          {SITE_CONFIG.designation}
        </p>

        <div className="mt-2.5 flex items-center gap-1.5 font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
          <MapPin className="h-3.5 w-3.5" />
          <span>{SITE_CONFIG.location}</span>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
          {SITE_CONFIG.tagline}
        </p>

        {/* Primary Resume CTA */}
        <div className="mt-5 flex w-full flex-col gap-2">
          <a
            href={withBasePath(SITE_CONFIG.resumePath)}
            download={SITE_CONFIG.resumeFilename}
            className="btn-inner-shadow inline-flex w-full items-center justify-center gap-2 rounded-xl bg-zinc-950 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200"
          >
            <FileDown className="h-4 w-4" />
            Download Resume
          </a>
          <a
            href={withBasePath(SITE_CONFIG.resumePath)}
            target="_blank"
            rel="noreferrer"
            className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-black/10 bg-black/[0.02] px-4 py-2 text-xs font-medium text-zinc-700 transition hover:bg-black/[0.06] dark:border-white/10 dark:bg-white/[0.03] dark:text-zinc-300 dark:hover:bg-white/[0.08]"
          >
            Preview CV (PDF)
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Social Links */}
        <div className="mt-5 flex w-full items-center gap-2">
          <a
            href={SITE_CONFIG.githubUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub profile"
            title="GitHub"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-black/10 bg-black/[0.02] text-zinc-700 transition hover:-translate-y-0.5 hover:bg-zinc-900 hover:text-white dark:border-white/10 dark:bg-white/[0.03] dark:text-zinc-300 dark:hover:bg-zinc-100 dark:hover:text-zinc-950"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={SITE_CONFIG.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn profile"
            title="LinkedIn"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-black/10 bg-black/[0.02] text-zinc-700 transition hover:-translate-y-0.5 hover:bg-zinc-900 hover:text-white dark:border-white/10 dark:bg-white/[0.03] dark:text-zinc-300 dark:hover:bg-zinc-100 dark:hover:text-zinc-950"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href={SITE_CONFIG.instagramUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram photography"
            title="Photography on Instagram"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-black/10 bg-black/[0.02] text-zinc-700 transition hover:-translate-y-0.5 hover:bg-zinc-900 hover:text-white dark:border-white/10 dark:bg-white/[0.03] dark:text-zinc-300 dark:hover:bg-zinc-100 dark:hover:text-zinc-950"
          >
            <Instagram className="h-4 w-4" />
          </a>
          <a
            href={SITE_CONFIG.whatsappHref}
            target="_blank"
            rel="noreferrer"
            aria-label="WhatsApp"
            title="Message on WhatsApp"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-black/10 bg-black/[0.02] text-zinc-700 transition hover:-translate-y-0.5 hover:bg-zinc-900 hover:text-white dark:border-white/10 dark:bg-white/[0.03] dark:text-zinc-300 dark:hover:bg-zinc-100 dark:hover:text-zinc-950"
          >
            <MessageCircle className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${SITE_CONFIG.email}`}
            aria-label="Email Upanta"
            title={SITE_CONFIG.email}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-black/10 bg-black/[0.02] text-zinc-700 transition hover:-translate-y-0.5 hover:bg-zinc-900 hover:text-white dark:border-white/10 dark:bg-white/[0.03] dark:text-zinc-300 dark:hover:bg-zinc-100 dark:hover:text-zinc-950"
          >
            <Mail className="h-4 w-4" />
          </a>
        </div>

        {/* Desktop Quick Navigation Index */}
        <div className="mt-6 hidden w-full border-t border-black/10 pt-4 lg:block dark:border-white/10">
          <p className="mb-2 font-mono text-[10px] font-semibold tracking-widest text-zinc-400 uppercase">
            Sections
          </p>
          <nav className="grid grid-cols-1 gap-1">
            {QUICK_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group flex items-center justify-between rounded-lg px-2 py-1 text-xs text-zinc-600 transition hover:bg-black/[0.04] hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-white/[0.06] dark:hover:text-zinc-100"
              >
                <span>{item.label}</span>
                <span className="h-px w-3 bg-zinc-300 transition-all group-hover:w-5 group-hover:bg-teal-600 dark:bg-zinc-700 dark:group-hover:bg-emerald-400" />
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </motion.div>
  );
}
