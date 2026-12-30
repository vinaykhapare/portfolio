'use client';

import { skillsSection } from '@/lib/content/skills';
import { SkillCategory, SoftwareSkillType } from '@/lib/types';

import { Wrapper } from '@/components';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useState } from 'react';

type CategoryFilter = 'all' | SkillCategory;

const filterTabs: { label: string; value: CategoryFilter }[] = [
  { label: 'All', value: 'all' },
  { label: 'Frontend', value: 'frontend' },
  { label: 'Backend', value: 'backend' },
  { label: 'Databases', value: 'database' },
  { label: 'Languages', value: 'languages' },
  { label: 'Tools', value: 'tools' },
];

const domainGroups: {
  id: string;
  label: string;
  categories: SkillCategory[];
}[] = [
  { id: 'frontend', label: 'Frontend', categories: ['frontend'] },
  { id: 'backend', label: 'Backend & APIs', categories: ['backend'] },
  { id: 'database', label: 'Databases', categories: ['database'] },
  {
    id: 'languages-tools',
    label: 'Languages & Tooling',
    categories: ['languages', 'tools'],
  },
];

const categoryLabels: Record<SkillCategory, string> = {
  frontend: 'Frontend',
  backend: 'Backend',
  database: 'Database',
  languages: 'Language',
  tools: 'Tooling',
};

const LEDGER_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const Skills = () => {
  const { title, softwareSkills } = skillsSection;
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>('all');
  const prefersReducedMotion = useReducedMotion();

  const filteredSkills: SoftwareSkillType[] =
    activeFilter === 'all'
      ? softwareSkills
      : softwareSkills.filter((s) => s.category === activeFilter);

  return (
    <Wrapper id="skills">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        {/* Margin Ledger Rail */}
        <div className="lg:col-span-3 space-y-2">
          <span className="ledger-index block">03</span>
          <h2 className="heading-section">{title}</h2>
          <p className="text-sm text-ink-muted leading-relaxed">
            Languages, frameworks, and storage engines used across projects
          </p>
        </div>

        {/* Main Content Column */}
        <div className="lg:col-span-9 space-y-8">
          {/* Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter stack by category"
            className="flex flex-wrap items-center gap-1 p-1 w-fit rounded-lg bg-surface-recessed border border-line"
          >
            {filterTabs.map(({ label, value }) => {
              const isActive = activeFilter === value;
              return (
                <button
                  key={value}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(value)}
                  className={`
                    relative min-h-[34px] px-3 rounded-md font-mono text-xs cursor-pointer
                    transition-colors duration-150 ease-out
                    ${isActive ? 'text-accent-ink font-medium' : 'text-ink-secondary hover:text-ink'}
                  `}
                >
                  <span className="relative z-10">{label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="skills-filter-pill"
                      aria-hidden="true"
                      className="absolute inset-0 z-0 rounded-md bg-accent"
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { duration: 0.18, ease: LEDGER_EASE }
                      }
                    />
                  )}
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait" initial={false}>
            {activeFilter === 'all' ? (
              <motion.div
                key="all-grouped"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.16,
                  ease: LEDGER_EASE,
                }}
                className="border-t border-b border-line divide-y divide-line"
              >
                {domainGroups.map((group) => {
                  const items = softwareSkills.filter((s) =>
                    group.categories.includes(s.category)
                  );
                  return (
                    <div
                      key={group.id}
                      className="py-6 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start"
                    >
                      <div className="md:col-span-4 flex items-baseline justify-between md:block">
                        <h3 className="font-heading text-sm font-medium text-ink">
                          {group.label}
                        </h3>
                        <span className="font-mono text-xs text-ink-muted tabular-nums md:mt-1 md:block">
                          {items.length.toString().padStart(2, '0')} tools
                        </span>
                      </div>

                      <ul className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
                        {items.map((skill) => (
                          <li key={skill.name} className="space-y-0.5">
                            <span className="block font-heading text-sm font-medium text-ink">
                              {skill.name}
                            </span>
                            <span className="block text-sm text-ink-secondary leading-snug">
                              {skill.description}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </motion.div>
            ) : (
              <motion.ul
                key={activeFilter}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.16,
                  ease: LEDGER_EASE,
                }}
                className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-line"
              >
                {filteredSkills.map((skill) => (
                  <li
                    key={skill.name}
                    className="p-4 border-r border-b border-line bg-surface flex flex-col justify-between gap-2 hover:bg-surface-recessed/40 transition-colors duration-150 ease-out"
                  >
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="font-heading text-sm font-medium text-ink">
                        {skill.name}
                      </span>
                      <span className="font-mono text-xs text-ink-muted">
                        {categoryLabels[skill.category]}
                      </span>
                    </div>
                    <p className="text-sm text-ink-secondary leading-snug">
                      {skill.description}
                    </p>
                  </li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>
        </div>
      </div>
    </Wrapper>
  );
};

export default Skills;
