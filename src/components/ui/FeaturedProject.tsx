'use client';

import { FeaturedProjectType } from '@/lib/types';
import { cn } from '@/lib/utils/helper';

import { Icon } from '@iconify/react';
import { motion } from 'framer-motion';
import Image from 'next/image';

interface Props extends FeaturedProjectType {
  align?: 'left' | 'right';
  index?: number;
}

const getDomain = (url: string) => {
  try {
    return new URL(url).hostname.replace('www.', '');
  } catch {
    return url;
  }
};

const getCategoryLabel = (name: string) => {
  const lower = name.toLowerCase();
  if (lower.includes('event')) return 'Full-Stack Web Application';
  if (lower.includes('mark') || lower.includes('view')) return 'Real-Time Developer Tool';
  if (lower.includes('charity')) return 'Philanthropy & Cloud Platform';
  if (lower.includes('note')) return 'Productivity & Management System';
  return 'Full-Stack Application';
};

const FeaturedProject = ({
  img,
  name,
  url,
  repo,
  description,
  tasks,
  tags,
  align = 'left',
  index = 0,
}: Props) => {
  const isImageRight = align === 'right' || index % 2 === 0;
  const domain = getDomain(url);
  const category = getCategoryLabel(name);

  return (
    <motion.article
      aria-label={`Featured project: ${name}`}
      className="relative z-10 w-full"
    >
      {/* ── Main Showcase Card Container (Zero Overlapping, Layered Depth) ──── */}
      <div className="group relative rounded-3xl bg-white/95 dark:bg-[#0b0f19]/80 backdrop-blur-xl border border-slate-200/90 dark:border-white/[0.08] p-6 sm:p-8 lg:p-10 shadow-xl shadow-slate-200/40 dark:shadow-[0_20px_50px_rgba(0,0,0,0.4)] transition-all duration-300 hover:border-accent/40 hover:shadow-2xl hover:shadow-accent/5">
        
        {/* Top-Edge Hardware Highlight Line */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px rounded-t-3xl bg-gradient-to-r from-transparent via-accent/30 dark:via-white/15 to-transparent"
        />

        {/* Ambient Corner Backlight (Strictly behind content with -z-10) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-16 -right-16 w-64 h-64 rounded-full bg-accent/[0.07] blur-3xl -z-10 group-hover:bg-accent/[0.12] transition-colors duration-500"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-16 -left-16 w-64 h-64 rounded-full bg-sky-500/[0.05] blur-3xl -z-10 group-hover:bg-sky-500/[0.08] transition-colors duration-500"
        />

        {/* ── Side-by-Side Content Grid (Zero Collision) ───────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* ── Text Details Column ────────────────────────────────────────── */}
          <div
            className={cn(
              'flex flex-col justify-center space-y-5 order-2',
              isImageRight ? 'lg:col-span-6 lg:order-1' : 'lg:col-span-6 lg:order-2'
            )}
          >
            {/* Metadata Bar */}
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-accent/10 border border-accent/25 text-accent shadow-sm">
                0{index + 1}
              </span>
              <span className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400 font-semibold">
                {category}
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 ml-auto font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Live Demo
              </span>
            </div>

            {/* Project Title */}
            <h3 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent transition-colors duration-200 inline-flex items-center gap-2 group/title"
              >
                <span>{name}</span>
                <span className="text-base text-accent opacity-0 -translate-x-1 group-hover/title:opacity-100 group-hover/title:translate-x-0 transition-all duration-200">
                  ↗
                </span>
              </a>
            </h3>

            {/* Overview Description */}
            <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {description}
            </p>

            {/* Architecture & Engineering Highlights Inset Card */}
            {tasks && (
              <div className="p-4 rounded-2xl bg-slate-50/90 dark:bg-white/[0.03] border border-slate-200/70 dark:border-white/[0.06] shadow-sm space-y-1.5">
                <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-accent font-semibold">
                  <Icon icon="solar:cpu-bolt-bold-duotone" width={16} height={16} />
                  <span>Architecture & Key Highlights</span>
                </div>
                <p className="text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {tasks}
                </p>
              </div>
            )}

            {/* Tech Stack Pills */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center px-2.5 py-1 rounded-lg bg-slate-100/90 dark:bg-white/[0.04] border border-slate-200/80 dark:border-white/[0.08] text-slate-700 dark:text-slate-300 font-mono text-[11px] font-medium hover:border-accent/40 hover:text-accent transition-colors"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Action CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open live demo for ${name}`}
                className="
                  inline-flex items-center gap-2 px-5 py-2.5 rounded-xl
                  font-mono text-xs sm:text-sm font-semibold text-white bg-accent
                  shadow-md shadow-accent/20 hover:bg-accent/90 hover:shadow-lg hover:shadow-accent/30
                  active:scale-[0.98] transition-all duration-200
                "
              >
                <span>Live Demo</span>
                <Icon icon="solar:arrow-right-up-linear" width={16} height={16} />
              </a>

              {repo && (
                <a
                  href={repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${name} source code on GitHub`}
                  className="
                    inline-flex items-center gap-2 px-4 py-2.5 rounded-xl
                    font-mono text-xs sm:text-sm font-medium
                    text-slate-700 dark:text-slate-300 bg-slate-100/90 dark:bg-white/[0.05]
                    border border-slate-200 dark:border-white/10
                    hover:border-accent/40 hover:text-accent
                    active:scale-[0.98] transition-all duration-200
                  "
                >
                  <Icon icon="tabler:brand-github" width={18} height={18} />
                  <span>Source Code</span>
                </a>
              )}
            </div>
          </div>

          {/* ── Visual Preview Column (Completely Separated, Zero Overlap) ──── */}
          <div
            className={cn(
              'order-1 w-full',
              isImageRight ? 'lg:col-span-6 lg:order-2' : 'lg:col-span-6 lg:order-1'
            )}
          >
            {/* Realistic Browser Window Shell */}
            <div className="relative rounded-2xl overflow-hidden bg-slate-100/90 dark:bg-slate-950 border border-slate-200/80 dark:border-white/[0.08] shadow-lg shadow-slate-200/30 dark:shadow-slate-950/60 transition-all duration-500 group-hover:border-accent/40 group-hover:shadow-xl">
              
              {/* Browser Window Title Bar */}
              <div className="flex items-center justify-between px-4 py-3 bg-slate-200/70 dark:bg-white/[0.04] border-b border-slate-200/70 dark:border-white/[0.06]">
                {/* macOS Window Controls */}
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
                </div>

                {/* Secure URL Address Bar */}
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 px-3 py-1 rounded-md bg-white/80 dark:bg-black/40 border border-slate-200/60 dark:border-white/5 font-mono text-[10px] text-slate-500 dark:text-slate-400 truncate max-w-[180px] sm:max-w-xs shadow-inner hover:text-accent hover:border-accent/30 transition-colors"
                  aria-label={`Open ${domain} in new tab`}
                >
                  <Icon icon="solar:lock-bold" width={10} height={10} className="text-emerald-500 shrink-0" />
                  <span className="truncate">{domain}</span>
                </a>

                {/* External Link Quick Action */}
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-400 hover:text-accent transition-colors"
                  aria-label={`Open ${name} in new tab`}
                >
                  <Icon icon="solar:arrow-right-up-linear" width={14} height={14} />
                </a>
              </div>

              {/* Responsive Aspect-Ratio Image Container - Fully Clickable */}
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit live site for ${name}`}
                className="relative aspect-[16/10] w-full block overflow-hidden bg-slate-900 dark:bg-slate-950 cursor-pointer"
              >
                <Image
                  src={img}
                  alt={`${name} production interface preview`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
                  className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  priority={index === 0}
                />

                <div className="absolute inset-0 bg-slate-950/0 group-hover:bg-slate-950/20 transition-colors duration-300 flex items-center justify-center">
                  <span className="opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 px-4 py-2 rounded-xl bg-slate-900/90 text-white font-mono text-xs font-semibold backdrop-blur-md border border-white/20 shadow-lg inline-flex items-center gap-1.5 hover:scale-105 active:scale-95">
                    <span>Visit Live Site</span>
                    <Icon icon="solar:arrow-right-up-linear" width={14} height={14} />
                  </span>
                </div>
              </a>
            </div>
          </div>

        </div>
      </div>
    </motion.article>
  );
};

export default FeaturedProject;
