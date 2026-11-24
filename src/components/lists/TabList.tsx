'use client';

import { ExperienceType } from '@/lib/types';

import { ListItem } from '@/components';

import { Icon } from '@iconify/react';
import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';

type Props = {
  experiences: ExperienceType[];
};

const formatDate = (d: string | Date) => {
  if (typeof d === 'string') {
    if (d.toLowerCase() === 'current' || d.toLowerCase() === 'present') return 'Present';
    return d.charAt(0).toUpperCase() + d.slice(1);
  }
  return String(d);
};

const TabList = ({ experiences }: Props) => {
  const [activeExperience, setActiveExperience] = useState(0);
  const current = experiences[activeExperience] || experiences[0];

  return (
    <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 min-h-[380px]">
      {/* ── Left Tab Rail ───────────────────────────────────────── */}
      <div
        role="tablist"
        aria-label="Work experience navigation"
        className="
          flex lg:flex-col overflow-x-auto lg:overflow-visible
          pb-2 lg:pb-0
          lg:w-64 shrink-0
          border-b lg:border-b-0 lg:border-l-2
          border-slate-200 dark:border-slate-800
          scrollbar-none
        "
      >
        {experiences.map(({ company }, i) => {
          const isActive = i === activeExperience;
          return (
            <button
              key={company}
              id={`tab-${i}`}
              role="tab"
              aria-selected={isActive}
              aria-controls={`tabpanel-${i}`}
              onClick={() => setActiveExperience(i)}
              className={`
                relative px-5 py-3.5 text-left font-mono text-xs sm:text-sm
                transition-all duration-200 shrink-0 lg:w-full rounded-r-xl
                focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent
                ${isActive
                  ? 'text-accent font-semibold bg-accent/10 lg:-ml-[2px] lg:border-l-2 lg:border-accent'
                  : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 hover:bg-slate-100/60 dark:hover:bg-slate-800/40'
                }
              `}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="truncate">{company}</span>
                {isActive && (
                  <span className="hidden lg:inline-block w-1.5 h-1.5 rounded-full bg-accent" />
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* ── Right Content Panel ─────────────────────────────────── */}
      <div className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.company}
            id={`tabpanel-${activeExperience}`}
            role="tabpanel"
            aria-labelledby={`tab-${activeExperience}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="glass-card p-6 sm:p-8 rounded-2xl space-y-6"
          >
            {/* Header: Role, Company & Timeframe */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-4 border-b border-slate-200/80 dark:border-white/[0.06]">
              <div>
                <h3 className="font-heading text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100 leading-snug">
                  {current.role}{' '}
                  <a
                    href={current.companyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-accent hover:underline underline-offset-4"
                  >
                    <span>@ {current.company}</span>
                    <Icon icon="solar:arrow-right-up-linear" width={16} height={16} />
                  </a>
                </h3>

                <div className="flex items-center gap-2 mt-1.5">
                  <Icon icon="solar:calendar-linear" width={14} height={14} className="text-slate-400" />
                  <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                    {formatDate(current.started)} — {formatDate(current.upto)}
                  </span>
                </div>
              </div>

              {/* Status Badge */}
              <div className="w-fit">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium bg-accent/10 border border-accent/25 text-accent">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                  {['current', 'present'].includes(current.upto.toString().toLowerCase())
                    ? 'Active'
                    : 'Completed'}
                </span>
              </div>
            </div>

            {/* Accomplishments & Responsibilities */}
            <div className="space-y-3">
              <h4 className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400 font-semibold">
                Key Contributions & Responsibilities
              </h4>
              <ul className="space-y-3">
                {current.tasks.map((task, idx) => (
                  <ListItem key={`${current.company}-task-${idx}`}>{task}</ListItem>
                ))}
              </ul>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default TabList;