'use client';

import { TabList } from '@/components';
import { experienceSection } from '../lib/content/experience';
import { getSectionAnimation } from '../styles/animations';
import { motion } from 'framer-motion';

const Experience = () => {
  const { title, experiences } = experienceSection;

  return (
    <motion.section
      id="experience"
      className="relative w-full max-w-3xl mx-auto py-28 px-6 sm:px-8"
      {...getSectionAnimation}
    >
      {/* Ambient glow */}
      <div
        aria-hidden
        className="
          pointer-events-none absolute -top-20 -right-20
          w-80 h-80 rounded-full
          bg-accent/[0.04] blur-[90px]
        "
      />

      {/* Section label */}
      <div className="flex items-center gap-4 mb-4">
        <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-accent/70">
          05 / Experience
        </span>
        <span className="flex-1 h-px bg-slate-100 dark:bg-slate-800" />
      </div>

      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="mb-12"
      >
        <h2 className="heading-secondary !mb-1.5">{title}</h2>
        <p className="font-mono text-[10px] tracking-[0.2em] uppercase
          text-slate-400 dark:text-slate-600">
          Where I've contributed
        </p>
      </motion.div>

      {/* Timeline entry bar */}
      <motion.div
        initial={{ opacity: 0, x: -12 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, ease: 'easeOut', delay: 0.15 }}
        className="relative flex items-center gap-3 pl-4
          border-l-2 border-slate-100 dark:border-slate-800 mb-10"
      >
        {/* Accent dot on the rail */}
        <span className="
          absolute -left-[5px] top-1/2 -translate-y-1/2
          w-2.5 h-2.5 rounded-full bg-accent
          ring-4 ring-white dark:ring-slate-950
          shadow-sm shadow-accent/30
        " />
        <p className="font-mono text-[9px] tracking-[0.22em] uppercase
          text-slate-400 dark:text-slate-600">
          Timeline
        </p>

        {/* Count badge */}
        <span className="
          ml-auto font-mono text-[9px] tracking-wider
          px-2 py-0.5 rounded-full
          bg-accent/8 border border-accent/20 text-accent
        ">
          {experiences.length} {experiences.length === 1 ? 'role' : 'roles'}
        </span>
      </motion.div>

      {/* Tab list */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease: 'easeOut', delay: 0.25 }}
      >
        <TabList experiences={experiences} />
      </motion.div>

    </motion.section>
  );
};

export default Experience;