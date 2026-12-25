'use client';

import { BLOG_POSTS } from '@/data/blogs';
import { SITE_CONFIG } from '@/data/portfolio';
import { PROJECTS } from '@/data/projects';
import { withBasePath } from '@/lib/utils';
import {
  ArrowRight,
  BookOpen,
  Code2,
  Copy,
  FileDown,
  Home,
  Moon,
  Search,
  Sun,
  Terminal,
  X,
} from 'lucide-react';
import { useTheme } from 'next-themes';
import { useRouter } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';

interface ActionItem {
  id: string;
  group: string;
  label: string;
  hint?: string;
  icon: React.ReactNode;
  run: () => void;
}

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [copied, setCopied] = useState(false);
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setOpen(false);
      }
    };
    const onCustomOpen = () => setOpen(true);

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('open-command-palette', onCustomOpen);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('open-command-palette', onCustomOpen);
    };
  }, []);

  const actions: ActionItem[] = useMemo(
    () => [
      {
        id: 'nav-home',
        group: 'Navigate',
        label: 'Home',
        hint: '/',
        icon: <Home className="h-4 w-4" />,
        run: () => router.push('/'),
      },
      {
        id: 'nav-about',
        group: 'Navigate',
        label: 'About Me & Publication',
        hint: '#about',
        icon: <ArrowRight className="h-4 w-4" />,
        run: () => router.push('/#about'),
      },
      {
        id: 'nav-skills',
        group: 'Navigate',
        label: 'Skills & Radar',
        hint: '#skills',
        icon: <ArrowRight className="h-4 w-4" />,
        run: () => router.push('/#skills'),
      },
      {
        id: 'nav-background',
        group: 'Navigate',
        label: 'Education, Experience & Awards',
        hint: '#background',
        icon: <ArrowRight className="h-4 w-4" />,
        run: () => router.push('/#background'),
      },
      {
        id: 'nav-lab',
        group: 'Navigate',
        label: 'Interactive Lab & Terminal',
        hint: '#lab',
        icon: <Terminal className="h-4 w-4" />,
        run: () => router.push('/#lab'),
      },
      {
        id: 'nav-contact',
        group: 'Navigate',
        label: 'Contact',
        hint: '#contact',
        icon: <ArrowRight className="h-4 w-4" />,
        run: () => router.push('/#contact'),
      },
      ...PROJECTS.map((project) => ({
        id: `proj-${project.slug}`,
        group: 'Projects',
        label: project.name,
        hint: project.category,
        icon: <Code2 className="h-4 w-4" />,
        run: () => router.push(`/projects/${project.slug}`),
      })),
      ...BLOG_POSTS.map((post) => ({
        id: `blog-${post.slug}`,
        group: 'Blog',
        label: post.title,
        hint: post.readTime,
        icon: <BookOpen className="h-4 w-4" />,
        run: () => router.push(`/blog/${post.slug}`),
      })),
      {
        id: 'act-theme',
        group: 'Actions',
        label: `Switch to ${resolvedTheme === 'dark' ? 'Light' : 'Dark'} Mode`,
        hint: 'Theme',
        icon: resolvedTheme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />,
        run: () => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark'),
      },
      {
        id: 'act-resume',
        group: 'Actions',
        label: 'Download Resume (PDF)',
        hint: 'CV',
        icon: <FileDown className="h-4 w-4" />,
        run: () => {
          const link = document.createElement('a');
          link.href = withBasePath(SITE_CONFIG.resumePath);
          link.download = SITE_CONFIG.resumeFilename;
          link.click();
        },
      },
      {
        id: 'act-email',
        group: 'Actions',
        label: copied ? 'Copied email!' : `Copy Email (${SITE_CONFIG.email})`,
        hint: 'Clipboard',
        icon: <Copy className="h-4 w-4" />,
        run: () => {
          navigator.clipboard?.writeText(SITE_CONFIG.email);
          setCopied(true);
          setTimeout(() => setCopied(false), 1200);
        },
      },
    ],
    [router, resolvedTheme, setTheme, copied]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        (item.hint && item.hint.toLowerCase().includes(q))
    );
  }, [actions, query]);

  if (!open) return null;

  const grouped = filtered.reduce<Record<string, ActionItem[]>>((acc, item) => {
    if (!acc[item.group]) acc[item.group] = [];
    acc[item.group].push(item);
    return acc;
  }, {});

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/45 px-4 pt-20 backdrop-blur-sm"
      onClick={() => setOpen(false)}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Command Palette"
        className="w-full max-w-lg overflow-hidden rounded-2xl border border-black/10 bg-white shadow-2xl dark:border-white/10 dark:bg-zinc-950"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-black/10 px-4 py-3 dark:border-white/10">
          <Search className="h-4 w-4 text-zinc-400" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to a section, project, blog, or action..."
            className="w-full bg-transparent text-sm outline-none placeholder:text-zinc-400 dark:text-zinc-100"
          />
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close command palette"
            className="rounded-md p-1 text-zinc-400 hover:bg-black/5 hover:text-zinc-700 dark:hover:bg-white/10 dark:hover:text-zinc-200"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {Object.keys(grouped).length === 0 ? (
            <p className="py-8 text-center text-sm text-zinc-500">No matches found.</p>
          ) : (
            Object.entries(grouped).map(([group, items]) => (
              <div key={group} className="mb-2 last:mb-0">
                <p className="px-2.5 py-1.5 font-mono text-[10px] font-semibold tracking-wider text-zinc-400 uppercase">
                  {group}
                </p>
                {items.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      item.run();
                      if (item.id !== 'act-email') setOpen(false);
                    }}
                    className="flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-left text-sm text-zinc-700 transition hover:bg-black/[0.05] dark:text-zinc-200 dark:hover:bg-white/[0.08]"
                  >
                    <span className="flex items-center gap-2.5">
                      <span className="text-zinc-400">{item.icon}</span>
                      <span className="line-clamp-1">{item.label}</span>
                    </span>
                    {item.hint && (
                      <span className="ml-2 shrink-0 font-mono text-[10px] text-zinc-400">{item.hint}</span>
                    )}
                  </button>
                ))}
              </div>
            ))
          )}
        </div>

        <div className="flex items-center justify-between border-t border-black/10 bg-zinc-50 px-4 py-2 font-mono text-[10px] text-zinc-500 dark:border-white/10 dark:bg-zinc-900/60 dark:text-zinc-400">
          <span>Press Esc to close</span>
          <span>Ctrl/⌘ + K anywhere</span>
        </div>
      </div>
    </div>
  );
}
