'use client';

import { SKILL_CATEGORIES, SKILL_RADAR } from '@/data/portfolio';
import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import {
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';
import { useTheme } from 'next-themes';
import { SectionHeading } from './SectionHeading';

export function SkillsSection() {
  const [activeTab, setActiveTab] = useState(SKILL_CATEGORIES[0].id);
  const [mounted, setMounted] = useState(false);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  const currentCategory = SKILL_CATEGORIES.find((cat) => cat.id === activeTab) || SKILL_CATEGORIES[0];
  const isDark = mounted ? resolvedTheme === 'dark' : false;

  return (
    <motion.section
      id="skills"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45 }}
      className="scroll-mt-28"
    >
      <SectionHeading
        eyebrow="Skills"
        title="Technical stack & proficiency map"
        description="Compiled from my CV, production internship, and public GitHub repositories."
      />

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
        {/* Radar Chart Card */}
        <div className="surface-card flex flex-col justify-between rounded-2xl p-5 xl:col-span-5">
          <div>
            <p className="font-mono text-[11px] font-medium tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
              Domain Radar
            </p>
            <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
              Relative focus across research, engineering, and robotics simulation.
            </p>
          </div>

          <div className="mt-2 h-64 w-full">
            {mounted ? (
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="70%" data={SKILL_RADAR}>
                  <PolarGrid stroke={isDark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.12)'} />
                  <PolarAngleAxis
                    dataKey="domain"
                    tick={{
                      fill: isDark ? '#a1a1aa' : '#52525b',
                      fontSize: 10,
                    }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: isDark ? '#18181b' : '#ffffff',
                      border: isDark ? '1px solid rgba(255,255,255,0.12)' : '1px solid rgba(0,0,0,0.1)',
                      borderRadius: '10px',
                      fontSize: '12px',
                      color: isDark ? '#f4f4f5' : '#111113',
                    }}
                  />
                  <Radar
                    name="Proficiency"
                    dataKey="score"
                    stroke={isDark ? '#34d399' : '#0f766e'}
                    fill={isDark ? '#34d399' : '#0f766e'}
                    fillOpacity={0.22}
                    strokeWidth={2}
                  />
                </RadarChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex h-full items-center justify-center font-mono text-xs text-zinc-400">
                Loading chart...
              </div>
            )}
          </div>
        </div>

        {/* Categorized Graphical Skill Bars */}
        <div className="surface-card rounded-2xl p-5 xl:col-span-7">
          <div className="no-scrollbar flex gap-1.5 overflow-x-auto pb-3">
            {SKILL_CATEGORIES.map((category) => {
              const active = category.id === activeTab;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setActiveTab(category.id)}
                  className={`shrink-0 rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                    active
                      ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950'
                      : 'border border-black/10 bg-black/[0.02] text-zinc-600 hover:bg-black/[0.06] dark:border-white/10 dark:bg-white/[0.03] dark:text-zinc-400 dark:hover:bg-white/[0.08]'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>

          <p className="mb-4 text-xs text-zinc-500 dark:text-zinc-400">{currentCategory.description}</p>

          <div className="space-y-3">
            {currentCategory.items.map((skill) => (
              <div key={skill.name}>
                <div className="mb-1 flex items-center justify-between gap-2 text-xs">
                  <div className="flex items-baseline gap-2">
                    <span className="font-medium text-zinc-900 dark:text-zinc-100">{skill.name}</span>
                    {skill.note && (
                      <span className="hidden text-[11px] text-zinc-500 sm:inline dark:text-zinc-400">
                        · {skill.note}
                      </span>
                    )}
                  </div>
                  <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                    {skill.level}%
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-200/80 dark:bg-zinc-800">
                  <motion.div
                    key={`${currentCategory.id}-${skill.name}`}
                    initial={{ width: 0 }}
                    animate={{ width: `${skill.level}%` }}
                    transition={{ duration: 0.55, ease: 'easeOut' }}
                    className="h-full rounded-full bg-gradient-to-r from-zinc-900 to-teal-600 dark:from-zinc-200 dark:to-emerald-400"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
}
