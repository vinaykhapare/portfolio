'use client';

import { skillsSection } from '@/lib/content/skills';

import { Wrapper } from '@/components';

import { Icon } from '@iconify/react';
import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';

type CategoryFilter = 'all' | 'frontend' | 'backend' | 'database' | 'languages' | 'tools';

const filterTabs: { label: string; value: CategoryFilter; icon: string }[] = [
  { label: 'All Stack', value: 'all', icon: 'solar:widget-bold-duotone' },
  { label: 'Frontend', value: 'frontend', icon: 'solar:palette-bold-duotone' },
  { label: 'Backend', value: 'backend', icon: 'solar:server-square-bold-duotone' },
  { label: 'Databases', value: 'database', icon: 'solar:database-bold-duotone' },
  { label: 'Languages', value: 'languages', icon: 'solar:code-circle-bold-duotone' },
  { label: 'Tools', value: 'tools', icon: 'solar:programming-bold-duotone' },
];

const tagTheme: Record<string, { bg: string; text: string; border: string; dot?: string }> = {
  'Daily Driver': {
    bg: 'bg-sky-500/10 dark:bg-sky-400/10',
    text: 'text-sky-600 dark:text-sky-400',
    border: 'border-sky-500/20 dark:border-sky-400/25',
    dot: 'bg-sky-500 dark:bg-sky-400',
  },
  'Production': {
    bg: 'bg-emerald-500/10 dark:bg-emerald-400/10',
    text: 'text-emerald-600 dark:text-emerald-400',
    border: 'border-emerald-500/20 dark:border-emerald-400/25',
  },
  'Internship': {
    bg: 'bg-amber-500/10 dark:bg-amber-400/10',
    text: 'text-amber-600 dark:text-amber-400',
    border: 'border-amber-500/20 dark:border-amber-400/25',
  },
  'Academic': {
    bg: 'bg-indigo-500/10 dark:bg-indigo-400/10',
    text: 'text-indigo-600 dark:text-indigo-400',
    border: 'border-indigo-500/20 dark:border-indigo-400/25',
  },
  'Currently Building': {
    bg: 'bg-purple-500/10 dark:bg-purple-400/10',
    text: 'text-purple-600 dark:text-purple-400',
    border: 'border-purple-500/20 dark:border-purple-400/25',
  },
};

const Skills = () => {
  const { title, skills } = skillsSection;
  const allSoftwareSkills = skills[0]?.softwareSkills ?? [];
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>('all');

  const coreSkills = allSoftwareSkills.filter((s) => s.isCore);
  const filteredSkills =
    activeFilter === 'all'
      ? allSoftwareSkills
      : allSoftwareSkills.filter((s) => s.category === activeFilter);

  return (
    <Wrapper id="skills" className="relative py-24 sm:py-32">
      {/* Section Header */}
      <div className="flex items-center gap-4 mb-4">
        <span className="section-label">03 / Skills</span>
        <span className="flex-1 h-px bg-slate-200 dark:bg-slate-800" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12"
      >
        <div>
          <h2 className="heading-secondary !mb-2">{title}</h2>
          <p className="font-mono text-xs tracking-wider uppercase text-slate-500 dark:text-slate-400">
            Languages, Frameworks, Architecture & Engineering Tooling
          </p>
        </div>

        {/* Total Count Badge */}
        <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 dark:bg-white/[0.05] border border-slate-200/80 dark:border-white/[0.08] w-fit">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="font-mono text-xs text-slate-700 dark:text-slate-300 font-medium">
            {allSoftwareSkills.length} Technologies In Stack
          </span>
        </div>
      </motion.div>

      {/* ── Spotlight: Core Working Stack ──────────────────── */}
      <div className="mb-12 p-6 sm:p-7 rounded-3xl glass-card relative overflow-hidden border-slate-200/80 dark:border-white/[0.08]">
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-44 h-44 bg-accent/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <Icon icon="solar:bolt-circle-bold-duotone" className="text-accent w-5 h-5" />
            <h3 className="font-heading font-semibold text-xs tracking-wider uppercase text-slate-900 dark:text-slate-100">
              Primary Working Stack
            </h3>
          </div>
          <span className="font-mono text-[11px] text-slate-400 dark:text-slate-500 hidden sm:inline">
            Production & Daily Driver Focus
          </span>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-9 gap-2 sm:gap-2.5 lg:gap-3">
          {coreSkills.map((skill) => (
            <div
              key={`core-${skill.name}`}
              className="
                group relative p-3 rounded-2xl
                bg-white/60 dark:bg-white/[0.02]
                border border-slate-200/70 dark:border-white/[0.06]
                hover:border-accent/40 hover:bg-white dark:hover:bg-white/[0.05]
                hover:shadow-md hover:shadow-accent/5
                transition-all duration-200 flex flex-col items-center text-center gap-1.5
              "
            >
              <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-slate-100/90 dark:bg-white/[0.05] group-hover:scale-110 transition-transform duration-200">
                <Icon icon={skill.icon} width={24} height={24} />
              </div>
              <span className="font-heading font-semibold text-xs text-slate-900 dark:text-slate-100">
                {skill.name}
              </span>
              <span className="font-mono text-[9px] uppercase tracking-wider text-accent font-medium">
                Core
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* ── Category Filter Tabs ───────────────────────────── */}
      <div className="flex flex-wrap items-center gap-2 mb-8">
        {filterTabs.map(({ label, value, icon }) => {
          const isActive = activeFilter === value;
          return (
            <button
              key={value}
              type="button"
              onClick={() => setActiveFilter(value)}
              className={`
                flex items-center gap-2 px-3.5 py-2 rounded-xl
                font-mono text-xs font-medium transition-all duration-200
                focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent
                ${
                  isActive
                    ? 'text-white bg-accent shadow-sm shadow-accent/25'
                    : 'text-slate-600 dark:text-slate-400 bg-white/70 dark:bg-slate-900/50 border border-slate-200/80 dark:border-white/[0.08] hover:bg-slate-100 dark:hover:bg-slate-800/80 hover:text-slate-900 dark:hover:text-white'
                }
              `}
            >
              <Icon icon={icon} width={15} height={15} />
              <span>{label}</span>
            </button>
          );
        })}
      </div>

      {/* ── Clean Metric-Free Technology Grid ──────────────── */}
      <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5">
        <AnimatePresence mode="popLayout">
          {filteredSkills.map((skill) => {
            const tag = tagTheme[skill.tag ?? ''] ?? tagTheme['Production'];
            return (
              <motion.div
                key={skill.name}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                whileHover={{ y: -2 }}
                className="
                  group relative p-3.5 rounded-2xl glass-card
                  border-slate-200/80 dark:border-white/[0.07]
                  hover:border-slate-300 dark:hover:border-white/20
                  transition-all duration-200 flex items-center justify-between gap-3
                "
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 shrink-0 rounded-xl flex items-center justify-center bg-slate-100 dark:bg-white/[0.05] border border-slate-200/60 dark:border-white/[0.06] group-hover:scale-105 transition-transform duration-200">
                    <Icon icon={skill.icon} width={22} height={22} />
                  </div>
                  <div className="truncate">
                    <h4 className="font-heading font-semibold text-sm text-slate-900 dark:text-slate-100 truncate">
                      {skill.name}
                    </h4>
                    {skill.description ? (
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                        {skill.description}
                      </p>
                    ) : (
                      <span className="font-mono text-[10px] uppercase text-slate-400 dark:text-slate-500">
                        {skill.category}
                      </span>
                    )}
                  </div>
                </div>

                {/* Contextual Usage Badge (No Percentages, No Progress Bars) */}
                {skill.tag && (
                  <div
                    className={`
                      shrink-0 flex items-center gap-1.5 px-2.5 py-1 rounded-lg
                      border text-[10px] font-mono font-medium whitespace-nowrap
                      ${tag.bg} ${tag.text} ${tag.border}
                    `}
                  >
                    {tag.dot && <span className={`w-1.5 h-1.5 rounded-full ${tag.dot} animate-pulse`} />}
                    <span>{skill.tag}</span>
                  </div>
                )}
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>

      {/* Engineering Competency Highlights */}
      <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-2xl glass-card border-slate-200/80 dark:border-white/[0.08]">
          <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent mb-4">
            <Icon icon="solar:shield-check-bold-duotone" width={24} height={24} />
          </div>
          <h3 className="font-heading font-bold text-base text-slate-900 dark:text-slate-100 mb-2">
            Secure Authentication & RBAC
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            Implementing robust JWT authorization, password hashing, protected API endpoints, and fine-grained role-based permissions.
          </p>
        </div>

        <div className="p-6 rounded-2xl glass-card border-slate-200/80 dark:border-white/[0.08]">
          <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent mb-4">
            <Icon icon="solar:bolt-bold-duotone" width={24} height={24} />
          </div>
          <h3 className="font-heading font-bold text-base text-slate-900 dark:text-slate-100 mb-2">
            Performance & Core Web Vitals
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            Optimizing rendering pipelines, lazy loading, image delivery, code splitting, and bundle sizes for instantaneous page loads.
          </p>
        </div>

        <div className="p-6 rounded-2xl glass-card border-slate-200/80 dark:border-white/[0.08]">
          <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent mb-4">
            <Icon icon="solar:server-path-bold-duotone" width={24} height={24} />
          </div>
          <h3 className="font-heading font-bold text-base text-slate-900 dark:text-slate-100 mb-2">
            Scalable Database Modeling
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            Architecting normalized relational and document schemas across PostgreSQL, MongoDB, and MSSQL with Prisma ORM and indexing.
          </p>
        </div>
      </div>
    </Wrapper>
  );
};

export default Skills;