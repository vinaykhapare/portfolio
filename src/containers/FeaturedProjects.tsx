'use client';

import featuredProjectsSection from '@/lib/content/featured-projects';

import { Wrapper } from '@/components';
import FeaturedProject from '@/components/ui/FeaturedProject';

import { Icon } from '@iconify/react';
import { motion } from 'framer-motion';

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const FeaturedProjects = () => {
  const { title, projects } = featuredProjectsSection;

  return (
    <Wrapper id="projects" className="relative py-24 sm:py-32 overflow-hidden">
      {/* ── Background Atmospheric Depth (Strictly -z-10 & pointer-events-none) ── */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full -z-10"
      >
        {/* Soft Ambient Radial Orbs */}
        <div className="absolute top-1/4 -left-32 w-[600px] h-[600px] rounded-full bg-accent/[0.04] dark:bg-accent/[0.07] blur-[160px]" />
        <div className="absolute top-2/3 -right-32 w-[550px] h-[550px] rounded-full bg-sky-500/[0.03] dark:bg-sky-400/[0.06] blur-[150px]" />
        <div className="absolute bottom-10 left-1/3 w-[450px] h-[450px] rounded-full bg-indigo-500/[0.02] dark:bg-indigo-500/[0.04] blur-[130px]" />

        {/* Subtle Architectural Dot Mesh behind cards */}
        <div
          className="absolute inset-0 opacity-[0.02] dark:opacity-[0.035]"
          style={{
            backgroundImage: 'radial-gradient(var(--color-accent) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      {/* Section Label */}
      <div className="flex items-center gap-4 mb-4">
        <span className="section-label">05 / Projects</span>
        <span className="flex-1 h-px bg-slate-200 dark:bg-slate-800" />
        <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
          {projects.length} Showcases
        </span>
      </div>

      {/* Section Header */}
      <div className="mb-14 sm:mb-16 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <h2 className="heading-secondary !mb-2">{title}</h2>
          <p className="font-mono text-xs tracking-wider uppercase text-slate-500 dark:text-slate-400">
            Selected Production Applications & Full-Stack Systems
          </p>
        </div>

        <a
          href="https://github.com/vinaykhapare?tab=repositories"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 font-mono text-xs text-slate-600 hover:text-accent dark:text-slate-400 dark:hover:text-accent transition-colors duration-200 w-fit px-3.5 py-2 rounded-xl border border-slate-200/80 dark:border-white/[0.08] bg-slate-100/70 dark:bg-white/[0.02] hover:border-accent/40"
        >
          <Icon icon="tabler:brand-github" width={16} height={16} />
          <span>All repositories</span>
          <Icon icon="solar:arrow-right-up-linear" width={14} height={14} />
        </a>
      </div>

      {/* Project Cards List - Zero Overlap, Structured Flow */}
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.05 }}
        className="flex flex-col gap-12 sm:gap-16 lg:gap-20"
      >
        {projects.map((project, i) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <FeaturedProject
              align={i % 2 === 0 ? 'right' : 'left'}
              index={i}
              {...project}
            />
          </motion.div>
        ))}
      </motion.div>

      {/* Bottom CTA */}
      <div className="mt-20 flex flex-col items-center gap-4">
        <div className="flex items-center gap-4 w-full max-w-xs">
          <span className="flex-1 h-px bg-slate-200 dark:bg-slate-800" />
          <span className="w-1.5 h-1.5 rounded-full bg-accent" />
          <span className="flex-1 h-px bg-slate-200 dark:bg-slate-800" />
        </div>

        <a
          href="https://github.com/vinaykhapare"
          target="_blank"
          rel="noopener noreferrer"
          className="
            group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl
            glass-card font-mono text-xs font-semibold uppercase tracking-wider
            hover:border-accent/40 hover:text-accent transition-all duration-200
            shadow-sm hover:shadow-lg hover:shadow-accent/5
          "
        >
          <Icon icon="tabler:brand-github" width={18} height={18} />
          <span>Explore More Work on GitHub</span>
          <span className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
            ↗
          </span>
        </a>
      </div>
    </Wrapper>
  );
};

export default FeaturedProjects;