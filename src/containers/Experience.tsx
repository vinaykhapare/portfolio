'use client';

import { experienceSection } from '@/lib/content/experience';

import { TabList } from '@/components';

import { motion } from 'framer-motion';

const Experience = () => {
  const { title, experiences } = experienceSection;

  return (
    <section
      id="experience"
      className="relative w-full max-w-4xl mx-auto py-24 sm:py-32 px-4 sm:px-6"
    >
      {/* Ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -right-20 w-80 h-80 rounded-full bg-accent/[0.04] blur-[100px]"
      />

      {/* Section label */}
      <div className="flex items-center gap-4 mb-4">
        <span className="section-label">04 / Experience</span>
        <span className="flex-1 h-px bg-slate-200 dark:bg-slate-800" />
      </div>

      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="mb-12 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4"
      >
        <div>
          <h2 className="heading-secondary !mb-2">{title}</h2>
          <p className="font-mono text-xs tracking-wider uppercase text-slate-500 dark:text-slate-400">
            Professional Internships & Leadership Roles
          </p>
        </div>

        <span className="font-mono text-xs px-3 py-1 rounded-full bg-accent/10 border border-accent/25 text-accent w-fit">
          {experiences.length} Positions
        </span>
      </motion.div>

      {/* Tab list */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease: 'easeOut', delay: 0.15 }}
      >
        <TabList experiences={experiences} />
      </motion.div>
    </section>
  );
};

export default Experience;