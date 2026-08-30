'use client';

import useWindowWidth from '@/lib/hooks/use-window-width';
import { ExperienceType } from '@/lib/types';
import { getBreakpointsWidth, getId } from '@/lib/utils/helper';
import { Link, ListItem } from '@/components';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type Props = {
  experiences: ExperienceType[];
};

const TabList = ({ experiences }: Props) => {
  const [activeExperience, setActiveExperience] = useState(0);
  const windowWidth = useWindowWidth();
  const sm = getBreakpointsWidth('sm');

  const { role, company, companyUrl, started, upto, tasks } =
    experiences[activeExperience];

  const sliderStyle =
    windowWidth <= sm
      ? { left: `calc(${activeExperience} * 120px)` }
      : { top: `calc(${activeExperience} * 2.5rem)` };

  return (
    <div className="flex flex-col sm:flex-row text-sm md:text-base gap-6 md:gap-10 min-h-[260px]">

      {/* ── Tab rail ──────────────────────────────────── */}
      <nav
        aria-label="Experience tabs"
        className="relative font-mono text-xs sm:text-sm
          flex sm:flex-col
          overflow-x-auto sm:overflow-visible
          sm:min-w-[160px] shrink-0
          scrollbar-none"
      >
        {experiences.map(({ company }, i) => (
          <button
            key={getId()}
            role="tab"
            aria-selected={i === activeExperience}
            onClick={() => setActiveExperience(i)}
            className={`
              relative h-10 min-w-[120px] sm:w-full
              px-4 sm:px-5 text-left
              capitalize font-mono text-xs sm:text-sm
              transition-colors duration-150
              focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40
              rounded-sm
              ${i === activeExperience
                ? 'text-accent bg-accent/5'
                : 'text-slate-500 dark:text-slate-400 hover:text-accent hover:bg-accent/5'}
            `}
          >
            {company}
          </button>
        ))}

        {/* Track */}
        <div className="
          absolute rounded-full bg-slate-200 dark:bg-slate-700/60
          h-0.5 w-full bottom-0 left-0
          sm:h-full sm:w-0.5 sm:bottom-auto sm:top-0 sm:left-0
        " />

        {/* Active indicator */}
        <motion.div
          layout
          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
          style={sliderStyle}
          className="
            absolute rounded-full bg-accent
            h-0.5 w-[120px] bottom-0 left-0
            sm:h-10 sm:w-0.5 sm:bottom-auto sm:top-0 sm:left-0
          "
        />
      </nav>

      {/* ── Content panel ─────────────────────────────── */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeExperience}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.18, ease: 'easeOut' }}
          className="flex-1 p-1 space-y-5"
        >
          {/* Role & company */}
          <div className="space-y-1.5">
            <h3 className="text-base md:text-lg font-semibold leading-snug
              text-slate-900 dark:text-slate-100">
              {role}{' '}
              <Link
                href={companyUrl}
                target="_blank"
                className="text-accent hover:underline underline-offset-4"
              >
                @ {company}
              </Link>
            </h3>

            {/* Date range */}
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-accent/60 shrink-0" />
              <p className="font-mono text-[11px] tracking-widest uppercase
                text-slate-500500 dark:text-slate-400">
                {/* {started} — {upto} */}
              </p>
            </div>
          </div>

          {/* Task list */}
          <ul className="space-y-2.5">
            {tasks.map((task) => (
              <ListItem key={getId()}>{task}</ListItem>
            ))}
          </ul>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default TabList;