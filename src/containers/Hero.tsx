'use client';

import { heroSection } from '@/lib/content/hero';
import { author, socialLinks } from '@/lib/content/portfolio';
import { resumeFileName } from '@/lib/utils/config';

import { Icon } from '@iconify/react';
import { motion, useReducedMotion } from 'framer-motion';

const ledgerSpecs = [
  { label: 'Focus', value: 'Full-Stack Web & Backend APIs' },
  { label: 'Frontend', value: 'React, Next.js, TypeScript, Tailwind CSS' },
  { label: 'Backend & Data', value: 'Node.js, Express, .NET, PostgreSQL' },
  { label: 'Education', value: 'B.Tech Computer Engineering, DKTE' },
];

const Hero = () => {
  const { title, tagline, description } = heroSection;
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="hero"
      className="pt-14 pb-20 sm:pt-24 sm:pb-28"
    >
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
        className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start"
      >
        {/* Left Column: Editorial Display & Actions */}
        <div className="lg:col-span-7 space-y-6">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-ink-muted tabular-nums">
            <span className="text-accent font-medium">01</span>
            <span className="text-ink font-medium">{title}</span>
            <span aria-hidden="true">/</span>
            <span>{author.location}</span>
          </div>

          <h1 className="heading-hero max-w-[18ch]">
            {tagline}
          </h1>

          <p className="text-base sm:text-lg leading-relaxed text-ink-secondary max-w-[54ch]">
            {description}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href="#projects"
              className="
                group/cta inline-flex items-center gap-2 h-11 px-5 rounded-lg
                bg-accent text-accent-ink text-sm font-medium
                hover:opacity-90 active:scale-[0.98]
                transition-[opacity,transform] duration-150 ease-out
              "
            >
              <span>Selected work</span>
              <Icon
                icon="lucide:arrow-down-right"
                width={16}
                height={16}
                aria-hidden="true"
                className="transition-transform duration-150 ease-out group-hover/cta:translate-x-0.5 group-hover/cta:translate-y-0.5"
              />
            </a>

            <a
              href={`/${resumeFileName}`}
              target="_blank"
              rel="noopener noreferrer"
              className="
                inline-flex items-center gap-2 h-11 px-5 rounded-lg
                bg-surface border border-line
                text-sm font-medium text-ink
                hover:border-line-strong active:scale-[0.98]
                transition-[border-color,transform] duration-150 ease-out
              "
            >
              <Icon icon="lucide:file-text" width={16} height={16} aria-hidden="true" className="text-ink-muted" />
              <span>Resume</span>
            </a>
          </div>
        </div>

        {/* Right Column: Engineering Specification Ledger */}
        <aside
          aria-label="Current engineering summary"
          className="lg:col-span-5 ledger-surface overflow-hidden"
        >
          <div className="flex items-center justify-between px-5 py-3.5 bg-surface-recessed/55 border-b border-line">
            <span className="font-mono text-xs text-ink font-medium">Engineering ledger</span>
            <span className="font-mono text-xs text-ink-muted tabular-nums">2026</span>
          </div>

          <dl className="divide-y divide-line px-5">
            {ledgerSpecs.map(({ label, value }) => (
              <div
                key={label}
                className="py-3.5 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-4"
              >
                <dt className="font-mono text-xs text-ink-muted shrink-0">
                  {label}
                </dt>
                <dd className="text-sm font-medium text-ink sm:text-right">
                  {value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="flex items-center justify-between px-5 py-3 border-t border-line bg-surface-recessed/35">
            <a
              href={socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group/gh inline-flex items-center gap-1.5 font-mono text-xs text-ink-secondary hover:text-accent transition-colors duration-150"
            >
              <Icon icon="lucide:github" width={13} height={13} aria-hidden="true" />
              <span>github.com/vinaykhapare</span>
              <Icon
                icon="lucide:arrow-up-right"
                width={12}
                height={12}
                aria-hidden="true"
                className="transition-transform duration-150 ease-out group-hover/gh:translate-x-0.5 group-hover/gh:-translate-y-0.5"
              />
            </a>
            <a
              href="#contact"
              className="font-mono text-xs text-accent hover:underline underline-offset-4"
            >
              Contact
            </a>
          </div>
        </aside>
      </motion.div>
    </section>
  );
};

export default Hero;
