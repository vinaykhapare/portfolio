'use client';

import { ExperienceType } from '@/lib/types';

import { ListItem } from '@/components';

import { Icon } from '@iconify/react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useState } from 'react';

type Props = {
  experiences: ExperienceType[];
};

const LEDGER_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const formatDate = (d: string | Date) => {
  if (typeof d === 'string') {
    if (d.toLowerCase() === 'current' || d.toLowerCase() === 'present') {
      return 'Present';
    }
    return d.charAt(0).toUpperCase() + d.slice(1);
  }
  return String(d);
};

const TabList = ({ experiences }: Props) => {
  const [activeExperience, setActiveExperience] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const current = experiences[activeExperience] || experiences[0];

  return (
    <div className="flex flex-col md:flex-row gap-6 md:gap-8">
      {/* Tab Rail */}
      <div
        role="tablist"
        aria-label="Work experience navigation"
        className="grid grid-cols-1 sm:grid-cols-3 md:flex md:flex-col gap-1.5 md:gap-0 md:w-60 shrink-0 md:border-l md:border-line"
      >
        {experiences.map(({ company, started }, i) => {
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
                relative px-4 py-3 text-left w-full cursor-pointer rounded-lg md:rounded-none
                border md:border-0 transition-colors duration-150 ease-out
                ${
                  isActive
                    ? 'text-ink font-medium bg-surface border-line-strong md:border-transparent'
                    : 'text-ink-muted border-line hover:text-ink hover:bg-surface-recessed/50'
                }
              `}
            >
              {isActive && (
                <motion.span
                  layoutId="experience-active-bar"
                  aria-hidden="true"
                  className="hidden md:block absolute top-0 bottom-0 -left-px w-0.5 bg-accent"
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : { duration: 0.18, ease: LEDGER_EASE }
                  }
                />
              )}
              <div className="flex items-baseline justify-between gap-2">
                <span className="block text-sm truncate">{company}</span>
                <span className="font-mono text-[11px] text-ink-muted tabular-nums shrink-0 md:hidden">
                  0{i + 1}
                </span>
              </div>
              <span className="block font-mono text-xs text-ink-muted tabular-nums mt-0.5">
                {formatDate(started)}
              </span>
            </button>
          );
        })}
      </div>

      {/* Details Panel */}
      <div className="flex-1 min-w-0">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={current.company}
            id={`tabpanel-${activeExperience}`}
            role="tabpanel"
            aria-labelledby={`tab-${activeExperience}`}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.18, ease: LEDGER_EASE }}
            className="ledger-surface p-6 sm:p-7 space-y-5"
          >
            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 pb-4 border-b border-line">
              <div>
                <span className="font-mono text-xs text-accent tabular-nums block mb-1">
                  0{activeExperience + 1} / {formatDate(current.started)} — {formatDate(current.upto)}
                </span>
                <h3 className="heading-entry">
                  {current.role}{' '}
                  <a
                    href={current.companyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/company inline-flex items-center gap-1 text-accent hover:underline underline-offset-4"
                  >
                    <span>@ {current.company}</span>
                    <Icon
                      icon="lucide:arrow-up-right"
                      width={15}
                      height={15}
                      aria-hidden="true"
                      className="transition-transform duration-150 ease-out group-hover/company:translate-x-0.5 group-hover/company:-translate-y-0.5"
                    />
                  </a>
                </h3>
              </div>

              <div className="hidden sm:flex items-center gap-1.5 font-mono text-xs text-ink-muted tabular-nums shrink-0">
                <Icon icon="lucide:calendar" width={14} height={14} aria-hidden="true" />
                <span>
                  {formatDate(current.started)} — {formatDate(current.upto)}
                </span>
              </div>
            </div>

            <ul className="space-y-3 max-w-[60ch]">
              {current.tasks.map((task, idx) => (
                <ListItem key={`${current.company}-task-${idx}`}>{task}</ListItem>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default TabList;
