'use client';

import { AWARDS, EDUCATION, EXPERIENCE, LANGUAGES_SPOKEN, LEADERSHIP } from '@/data/portfolio';
import { Award, Briefcase, GraduationCap, Languages, Users } from 'lucide-react';
import { motion } from 'motion/react';
import { SectionHeading } from './SectionHeading';

export function BackgroundSection() {
  return (
    <motion.section
      id="background"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.45 }}
      className="scroll-mt-28 space-y-6"
    >
      <SectionHeading
        eyebrow="Education & Experience"
        title="Academic foundation & hands-on engineering"
        description="Details from my Bachelor's degree in Software Engineering, industry internship, leadership roles, and awards."
      />

      {/* Experience */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
          <Briefcase className="h-3.5 w-3.5" />
          <span>Professional Experience</span>
        </div>

        {EXPERIENCE.map((exp) => (
          <div key={exp.company} className="surface-card rounded-2xl p-5 sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <h3 className="font-display text-lg font-semibold text-zinc-950 dark:text-zinc-50">
                  {exp.role}
                </h3>
                <p className="text-sm font-medium text-teal-700 dark:text-emerald-400">{exp.company}</p>
              </div>
              <span className="rounded-lg border border-black/10 bg-black/[0.025] px-2.5 py-1 font-mono text-[11px] text-zinc-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300">
                {exp.period}
              </span>
            </div>

            <p className="mt-2.5 text-sm text-zinc-600 dark:text-zinc-400">{exp.summary}</p>

            <div className="mt-4 grid grid-cols-1 gap-3.5">
              {exp.projects.map((proj) => (
                <div
                  key={proj.name}
                  className="rounded-xl border border-black/[0.07] bg-zinc-50/70 p-4 dark:border-white/[0.08] dark:bg-zinc-900/50"
                >
                  <h4 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">{proj.name}</h4>
                  <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {proj.bullets.map((b, i) => (
                      <li key={i} className="flex gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-400 dark:bg-zinc-500" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {proj.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-black/10 bg-white px-2 py-0.5 font-mono text-[10px] text-zinc-600 dark:border-white/10 dark:bg-zinc-950 dark:text-zinc-400"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Education */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
          <GraduationCap className="h-3.5 w-3.5" />
          <span>Educational Qualification</span>
        </div>

        {EDUCATION.map((edu) => (
          <div key={edu.institution} className="surface-card rounded-2xl p-5 sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <h3 className="font-display text-lg font-semibold text-zinc-950 dark:text-zinc-50">
                  {edu.degree}
                </h3>
                <p className="text-sm text-zinc-700 dark:text-zinc-300">
                  {edu.institution} · <span className="text-zinc-500 dark:text-zinc-400">{edu.major}</span>
                </p>
              </div>
              <div className="flex flex-col items-start gap-1 sm:items-end">
                <span className="rounded-lg border border-black/10 bg-black/[0.025] px-2.5 py-1 font-mono text-[11px] text-zinc-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300">
                  {edu.period}
                </span>
                <span className="font-mono text-[11px] font-medium text-teal-700 dark:text-emerald-400">
                  {edu.metric}
                </span>
              </div>
            </div>

            <ul className="mt-4 space-y-2 text-xs leading-relaxed text-zinc-600 sm:text-sm dark:text-zinc-400">
              {edu.details.map((detail, i) => (
                <li key={i} className="flex gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-600 dark:bg-emerald-400" />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Leadership + Awards */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="surface-card rounded-2xl p-5">
          <div className="mb-3.5 flex items-center gap-2 text-xs font-semibold tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
            <Users className="h-3.5 w-3.5" />
            <span>Leadership & Community</span>
          </div>
          <div className="space-y-4">
            {LEADERSHIP.map((item) => (
              <div key={item.role + item.org} className="border-l-2 border-zinc-200 pl-3.5 dark:border-zinc-800">
                <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">{item.role}</p>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  {item.org} · <span className="font-mono text-[10px]">{item.period}</span>
                </p>
                <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <div className="surface-card flex-1 rounded-2xl p-5">
            <div className="mb-3.5 flex items-center gap-2 text-xs font-semibold tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
              <Award className="h-3.5 w-3.5" />
              <span>Honours & Awards</span>
            </div>
            <div className="space-y-3">
              {AWARDS.map((award) => (
                <div
                  key={award.title + award.event}
                  className="rounded-xl border border-black/[0.06] bg-zinc-50/70 p-3 dark:border-white/[0.07] dark:bg-zinc-900/50"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">{award.title}</p>
                    <span className="font-mono text-[10px] text-zinc-500 dark:text-zinc-400">{award.year}</span>
                  </div>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400">{award.event}</p>
                  <p className="mt-0.5 text-[11px] text-teal-700 dark:text-emerald-400">{award.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="surface-card rounded-2xl p-4">
            <div className="mb-2 flex items-center gap-2 text-xs font-semibold tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
              <Languages className="h-3.5 w-3.5" />
              <span>Languages</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {LANGUAGES_SPOKEN.map((lang) => (
                <div
                  key={lang.name}
                  className="rounded-lg border border-black/10 bg-black/[0.02] px-2.5 py-1.5 text-xs dark:border-white/10 dark:bg-white/[0.03]"
                >
                  <span className="font-medium text-zinc-900 dark:text-zinc-100">{lang.name}</span>
                  <span className="ml-1.5 text-[11px] text-zinc-500 dark:text-zinc-400">{lang.note}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
