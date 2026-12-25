'use client';

import { cn, withBasePath } from '@/lib/utils';
import { SITE_CONFIG } from '@/data/portfolio';
import { Menu, Search, X } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { ThemeToggle } from './ThemeToggle';

const NAV_ITEMS = [
  { label: 'About', href: '/#about' },
  { label: 'Skills', href: '/#skills' },
  { label: 'Background', href: '/#background' },
  { label: 'Projects', href: '/#projects' },
  { label: 'Lab', href: '/#lab' },
  { label: 'Video', href: '/#video-resume' },
  { label: 'Blog', href: '/#blog' },
  { label: 'Contact', href: '/#contact' },
];

export function Navbar({ onOpenCommand }: { onOpenCommand?: () => void }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const handleOpenCommand = () => {
    if (onOpenCommand) {
      onOpenCommand();
    } else {
      window.dispatchEvent(new CustomEvent('open-command-palette'));
    }
  };

  return (
    <header className="fixed top-0 right-0 left-0 z-40 px-4 pt-3 sm:px-6 sm:pt-4">
      <div
        className={cn(
          'mx-auto flex max-w-6xl items-center justify-between rounded-2xl border px-3.5 py-2.5 transition-all duration-200 sm:px-4',
          scrolled
            ? 'border-black/10 bg-white/85 shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-zinc-950/85'
            : 'border-black/[0.07] bg-white/70 backdrop-blur-md dark:border-white/[0.08] dark:bg-zinc-950/65'
        )}
      >
        <Link href="/" className="group flex items-center gap-2.5 text-sm font-semibold tracking-tight">
          <span className="inline-flex h-7 w-7 items-center justify-center overflow-hidden rounded-lg border border-black/10 bg-zinc-900 font-mono text-xs font-bold text-white transition group-hover:scale-105 dark:border-white/15 dark:bg-zinc-100 dark:text-zinc-950">
            UB
          </span>
          <span className="hidden sm:inline font-display">{SITE_CONFIG.name}</span>
          <span className="sm:hidden font-display">{SITE_CONFIG.shortName}</span>
        </Link>

        <nav aria-label="Primary Navigation" className="hidden items-center gap-0.5 lg:flex">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-lg px-2.5 py-1.5 text-xs font-medium text-zinc-600 transition hover:bg-black/[0.05] hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-white/[0.07] dark:hover:text-zinc-100"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={handleOpenCommand}
            aria-label="Open command palette"
            className="hidden items-center gap-2 rounded-lg border border-black/10 bg-black/[0.03] px-2.5 py-1.5 text-xs text-zinc-600 transition hover:bg-black/[0.07] sm:inline-flex dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300 dark:hover:bg-white/[0.1]"
          >
            <Search className="h-3.5 w-3.5" />
            <span className="hidden md:inline">Jump</span>
            <kbd className="rounded border border-black/10 bg-white px-1 py-0.5 font-mono text-[10px] text-zinc-500 dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-400">
              ⌘K
            </kbd>
          </button>

          <a
            href={withBasePath(SITE_CONFIG.resumePath)}
            download={SITE_CONFIG.resumeFilename}
            className="hidden rounded-lg bg-zinc-900 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-zinc-700 md:inline-flex dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-300"
          >
            Resume
          </a>

          <ThemeToggle />

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-black/10 bg-black/[0.03] text-zinc-700 transition hover:bg-black/[0.07] lg:hidden dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-200 dark:hover:bg-white/[0.1]"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="mx-auto mt-2 max-w-6xl rounded-2xl border border-black/10 bg-white/95 p-3 shadow-lg backdrop-blur-xl lg:hidden dark:border-white/10 dark:bg-zinc-950/95">
          <div className="grid grid-cols-2 gap-1">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-zinc-700 transition hover:bg-black/[0.05] dark:text-zinc-300 dark:hover:bg-white/[0.08]"
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="mt-3 flex items-center gap-2 border-t border-black/10 pt-3 dark:border-white/10">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                handleOpenCommand();
              }}
              className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-black/10 px-3 py-2 text-xs font-medium text-zinc-700 dark:border-white/10 dark:text-zinc-300"
            >
              <Search className="h-3.5 w-3.5" />
              Quick Jump
            </button>
            <a
              href={withBasePath(SITE_CONFIG.resumePath)}
              download={SITE_CONFIG.resumeFilename}
              className="flex flex-1 items-center justify-center rounded-lg bg-zinc-900 px-3 py-2 text-xs font-medium text-white dark:bg-zinc-100 dark:text-zinc-950"
            >
              Download CV
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
