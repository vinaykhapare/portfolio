'use client';

import { heroSection } from '@/lib/content/hero';
import { resumeFileName } from '@/lib/utils/config';

import { Wrapper } from '@/components';

import { Icon } from '@iconify/react';
import { motion } from 'framer-motion';

const heroBadges = [
  { name: 'Full-Stack', icon: 'solar:code-square-bold' },
  { name: 'React / Next.js', icon: 'logos:nextjs-icon' },
  { name: 'TypeScript', icon: 'logos:typescript-icon' },
  { name: 'Node / .NET', icon: 'solar:server-square-bold' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

const Hero = () => {
  const { subtitle, title, tagline, description, specialText } = heroSection;

  return (
    <Wrapper
      id="hero"
      className="
        relative flex flex-col justify-center
        min-h-[calc(100vh-80px)] pt-28 sm:pt-32 pb-16
        overflow-hidden
        px-4 sm:px-6 md:px-8
      "
    >
      {/* Background Ambient Glows - Linear/Vercel Aesthetic */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -left-32 w-[580px] h-[580px] rounded-full bg-accent/10 blur-[140px] dark:bg-accent/[0.08]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 -right-24 w-[460px] h-[460px] rounded-full bg-sky-500/10 blur-[130px] dark:bg-sky-400/[0.05]"
      />

      {/* Subtle modern dot-grid background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.035] dark:opacity-[0.05]"
        style={{
          backgroundImage:
            'radial-gradient(var(--color-accent) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="relative z-10 max-w-4xl space-y-7"
      >
        {/* Availability Badge */}
        <motion.div variants={itemVariants} className="flex items-center gap-3">
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-accent/10 border border-accent/25 backdrop-blur-md shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span className="font-mono text-[11px] font-medium tracking-wider text-slate-800 dark:text-slate-200">
              {specialText}
            </span>
          </div>

          <span className="hidden sm:inline-block font-mono text-xs text-slate-500 dark:text-slate-400">
            • {subtitle}
          </span>
        </motion.div>

        {/* Semantic Single H1 with Gradient Accent */}
        <motion.div variants={itemVariants} className="space-y-3">
          <h1 className="heading-hero">
            <span className="block text-slate-900 dark:text-slate-100 font-extrabold tracking-tight">
              {title}
            </span>
            <span className="block mt-2 bg-gradient-to-r from-accent via-sky-400 to-indigo-400 bg-clip-text text-transparent font-extrabold tracking-tight">
              {tagline}
            </span>
          </h1>
        </motion.div>

        {/* Description */}
        <motion.p
          variants={itemVariants}
          className="
            max-w-2xl
            text-base sm:text-lg md:text-xl
            leading-relaxed
            text-slate-600 dark:text-slate-300
            font-normal
          "
        >
          {description}
        </motion.p>

        {/* Tech Stack Badges Strip */}
        <motion.div
          variants={itemVariants}
          className="flex flex-wrap items-center gap-2 pt-1"
        >
          <span className="font-mono text-[11px] tracking-wider uppercase text-slate-500 dark:text-slate-400 mr-2">
            Focus:
          </span>
          {heroBadges.map(({ name, icon }) => (
            <div
              key={name}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-100/80 dark:bg-white/[0.04] border border-slate-200/80 dark:border-white/[0.08] text-xs font-mono text-slate-700 dark:text-slate-300"
            >
              <Icon icon={icon} width={14} height={14} className="text-accent" />
              <span>{name}</span>
            </div>
          ))}
        </motion.div>

        {/* Dual CTA Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-wrap items-center gap-4 pt-3"
        >
          {/* Primary CTA */}
          <motion.a
            href="#projects"
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="
              inline-flex items-center gap-2.5
              px-7 py-3.5 rounded-xl
              font-mono text-sm tracking-wide font-semibold
              bg-accent text-white
              shadow-lg shadow-accent/25
              hover:shadow-xl hover:shadow-accent/40
              hover:bg-accent/90
              transition-all duration-200 ease-out
            "
          >
            <span>Explore Projects</span>
            <Icon icon="solar:arrow-right-up-linear" width={18} height={18} />
          </motion.a>

          {/* Secondary CTA */}
          <motion.a
            href={`/${resumeFileName}`}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="
              inline-flex items-center gap-2
              px-6 py-3.5 rounded-xl
              font-mono text-sm tracking-wide font-medium
              bg-white/80 dark:bg-slate-900/80
              border border-slate-200 dark:border-white/10
              text-slate-800 dark:text-slate-200
              hover:bg-slate-50 dark:hover:bg-slate-800/80
              hover:border-accent/40
              transition-all duration-200 ease-out
              backdrop-blur-sm
            "
          >
            <Icon icon="solar:document-text-linear" width={18} height={18} className="text-accent" />
            <span>Resume</span>
          </motion.a>

          {/* Contact Link */}
          <motion.a
            href="#contact"
            whileHover={{ x: 3 }}
            className="
              inline-flex items-center gap-1.5
              px-4 py-3.5 rounded-xl
              font-mono text-sm tracking-wide
              text-slate-500 hover:text-accent dark:text-slate-400 dark:hover:text-accent
              transition-colors duration-200
            "
          >
            <span>Get in touch</span>
            <span>→</span>
          </motion.a>
        </motion.div>
      </motion.div>

      {/* Floating Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="
          absolute bottom-8 left-1/2 -translate-x-1/2
          hidden md:flex flex-col items-center gap-2
        "
        aria-hidden="true"
      >
        <span className="font-mono text-[10px] tracking-[0.25em] uppercase text-slate-500 dark:text-slate-400">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="w-1 h-6 rounded-full bg-gradient-to-b from-accent to-transparent"
        />
      </motion.div>
    </Wrapper>
  );
};

export default Hero;