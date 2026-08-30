'use client';

import featuredProjectsSection from '@/lib/content/featured-projects';
import { Wrapper } from '@/components';
import FeaturedProject from '@/components/ui/FeaturedProject';
import { getSectionAnimation } from '@/styles/animations';
import { motion } from 'framer-motion';

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
};

const FeaturedProjects = () => {
  const { title, projects } = featuredProjectsSection;

  return (
    <Wrapper id="projects" {...getSectionAnimation}>

      {/* Section label */}
      <div className="flex items-center gap-4 mb-4">
        <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-accent/70">
          04 / Projects
        </span>
        <span className="flex-1 h-px bg-slate-100 dark:bg-slate-800" />
      </div>

      {/* Header */}
      <div className="mb-16 lg:mb-28">
        <h2 className="heading-secondary !mb-2 capitalize">{title}</h2>

        <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-accent/60 lg:hidden">
          Featured Projects
        </p>

        <p className="hidden lg:block font-mono text-xs tracking-wide text-slate-400 dark:text-slate-600 mt-1">
          A selection of things I've built
        </p>
      </div>

      {/* Project list */}
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.05 }}
        className="flex flex-col gap-0"
      >
        {projects.map((project, i) => (
          <motion.div
            key={project.id}
            variants={{
              hidden: { opacity: 0, y: 32 },
              show: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.6, ease: 'easeOut' },
              },
            }}
            className="relative group/project"
          >
            {/* Ghost index watermark */}
            <span
              aria-hidden
              className="
                absolute -top-6 right-0 z-0
                font-mono font-black leading-none
                select-none pointer-events-none
                text-[clamp(4rem,10vw,8rem)]
                text-slate-100 dark:text-slate-800/40
                opacity-100 group-hover/project:opacity-70
                transition-opacity duration-500
              "
            >
              {String(i + 1).padStart(2, '0')}
            </span>

            <FeaturedProject
              align={i % 2 === 0 ? 'right' : 'left'}
              {...project}
            />

            {/* Divider */}
            {i < projects.length - 1 && (
              <div className="my-20 md:my-28 lg:my-36 flex items-center gap-4">
                <span className="flex-1 h-px bg-slate-100 dark:bg-slate-800/80" />
                <span className="flex gap-2 items-center">
                  <span className="w-1 h-1 rounded-full bg-accent/25" />
                  <span className="w-1.5 h-1.5 rounded-full bg-accent/55" />
                  <span className="w-1 h-1 rounded-full bg-accent/25" />
                </span>
                <span className="flex-1 h-px bg-slate-100 dark:bg-slate-800/80" />
              </div>
            )}
          </motion.div>
        ))}
      </motion.div>

      {/* Bottom CTA */}
      <div className="mt-20 lg:mt-32 flex flex-col items-center gap-3">
        <div className="flex items-center gap-3">
          <span className="w-8 h-px bg-slate-100 dark:bg-slate-800" />

          <a
            href="https://github.com/vinaykhapare"
            target="_blank"
            rel="noopener noreferrer"
            className="
              group flex items-center gap-2
              font-mono text-[10px] tracking-[0.2em] uppercase
              text-slate-400 dark:text-slate-600
              hover:text-accent transition-colors duration-200
            "
          >
            More on GitHub
            <span
              className="
                inline-block transition-transform duration-200
                group-hover:translate-x-0.5 group-hover:-translate-y-0.5
              "
            >
              ↗
            </span>
          </a>

          <span className="w-8 h-px bg-slate-100 dark:bg-slate-800" />
        </div>
      </div>

    </Wrapper>
  );
};

export default FeaturedProjects;