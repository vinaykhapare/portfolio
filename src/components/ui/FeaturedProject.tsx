import { FeaturedProjectType } from '@/lib/types';
import { blurImageURL } from '@/lib/utils/config';
import { cn } from '@/lib/utils/helper';

import { Icon } from '@iconify/react';
import { motion, MotionProps } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';

interface Props extends FeaturedProjectType, MotionProps {
  align?: 'left' | 'right';
}

// ─── Sub-components ───────────────────────────────────────────────────────────

const TagList = ({ tags, align }: { tags: string[]; align: 'left' | 'right' }) => (
  <div className={cn('flex flex-wrap gap-2', align === 'right' ? 'justify-end' : 'justify-start')}>
    {tags.map((tag) => (
      <span
        key={tag.replaceAll(' ', '')}
        className="font-mono text-[10px] tracking-widest uppercase
          px-2.5 py-1 rounded-full
          bg-accent/10 border border-accent/20 text-accent"
      >
        {tag}
      </span>
    ))}
  </div>
);

const ProjectLinks = ({
  repo, url, align,
}: {
  repo?: string; url: string; align: 'left' | 'right';
}) => (
  <div className={cn('flex items-center gap-4', align === 'right' ? 'justify-end' : 'justify-start')}>
    {repo && (
      <a href={repo} target="_blank" rel="noopener noreferrer"
        aria-label="View source on GitHub"
        className="text-slate-400 hover:text-accent transition-colors duration-200">
        <Icon icon="tabler:brand-github" width={20} height={20} />
      </a>
    )}
    <a href={url} target="_blank" rel="noopener noreferrer"
      aria-label="Open live project"
      className="text-slate-400 hover:text-accent transition-colors duration-200">
      <Icon icon="ci:external-link" width={20} height={20} />
    </a>
  </div>
);

// ─── Main ─────────────────────────────────────────────────────────────────────

const FeaturedProject = ({
  img, name, url, repo,
  description, tasks, tags,
  align = 'left',
  ...rest
}: Props) => {
  const isLeft = align === 'left';

  return (
    <motion.article
      aria-label={`Featured project: ${name}`}
      className="relative w-full"
      {...rest}
    >

      {/* ── DESKTOP ── true overlap layout ───────────────────────────────── */}
      <div className="hidden lg:block relative w-full h-[420px]">

        {/* ── Image panel — 65% wide, flush to one side ── */}
        <div
          className={cn(
            'absolute top-0 bottom-0 w-[65%] rounded-2xl overflow-hidden group',
            isLeft ? 'right-0' : 'left-0'
          )}
        >
          <Image
            src={img}
            alt={name}
            fill
            sizes="65vw"
            className="object-cover transition-transform duration-700 ease-out
              group-hover:scale-[1.04]"
            placeholder="blur"
            blurDataURL={blurImageURL}
            priority
          />

          {/* Directional gradient so text card reads clearly over image edge */}
          <div
            className={cn(
              'absolute inset-0 pointer-events-none',
              isLeft
                ? 'bg-gradient-to-r from-white/0 via-white/0 to-white/10 dark:to-slate-950/20'
                : 'bg-gradient-to-l from-white/0 via-white/0 to-white/10 dark:to-slate-950/20'
            )}
          />

          {/* Dark scrim — lightens on hover */}
          <div className="absolute inset-0 bg-slate-900/25 group-hover:bg-slate-900/10
            transition-colors duration-400" />

          {/* Invisible full-area link */}
          <Link href={url} target="_blank" rel="noopener noreferrer"
            className="absolute inset-0 z-10" aria-label={`Open ${name}`} />
        </div>

        {/* ── Text card — 52% wide, centred vertically, overlapping image ── */}
        <div
          className={cn(
            'absolute top-1/2 -translate-y-1/2 w-[52%] z-20',
            isLeft ? 'left-0' : 'right-0'
          )}
        >
          {/* Glassmorphism card */}
          <div className="
            rounded-2xl p-7
            bg-white/90 dark:bg-slate-900/90
            backdrop-blur-md
            border border-white/60 dark:border-slate-700/50
            shadow-2xl shadow-slate-300/30 dark:shadow-slate-950/60
          ">
            {/* Featured label */}
            <p className="font-mono text-[10px] tracking-widest uppercase
              text-accent/80 mb-3">
              Featured Project
            </p>

            {/* Project name */}
            <h3 className="text-xl font-bold tracking-tight mb-4
              text-slate-900 dark:text-slate-100 leading-snug">
              <a href={url} target="_blank" rel="noopener noreferrer"
                className="hover:text-accent transition-colors duration-200">
                {name}
              </a>
            </h3>

            {/* Description */}
            <p className="text-sm leading-relaxed mb-4
              text-slate-600 dark:text-slate-400">
              {description}
            </p>

            {/* Tasks divider */}
            {tasks && (
              <div className="mb-5">
                <div className="flex items-center gap-2 mb-2">
                  <span className="h-px flex-1 bg-slate-200 dark:bg-slate-700/60" />
                  <span className="font-mono text-[9px] tracking-widest uppercase
                    text-slate-400 dark:text-slate-500 shrink-0">
                    Tasks & Achievements
                  </span>
                  <span className="h-px flex-1 bg-slate-200 dark:bg-slate-700/60" />
                </div>
                <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  {tasks}
                </p>
              </div>
            )}

            {/* Footer: tags + links */}
            <div className="flex items-center justify-between gap-3 flex-wrap">
              <TagList tags={tags} align={isLeft ? 'left' : 'right'} />
              <ProjectLinks repo={repo} url={url} align={isLeft ? 'right' : 'left'} />
            </div>
          </div>

          {/* Accent corner pip */}
          <div
            className={cn(
              'absolute -bottom-2 w-4 h-4 rounded-full bg-accent',
              'ring-4 ring-white dark:ring-slate-900',
              isLeft ? '-left-2' : '-right-2'
            )}
          />
        </div>

        {/* Project index watermark */}
        <div
          className={cn(
            'absolute bottom-4 font-mono font-black text-[5rem] leading-none select-none pointer-events-none',
            'text-slate-100 dark:text-slate-800/50',
            isLeft ? 'right-6' : 'left-6'
          )}
          aria-hidden
        >
        </div>
      </div>

      {/* ── MOBILE ───────────────────────────────────────────────────────── */}
      <div className="lg:hidden rounded-2xl overflow-hidden
        bg-white dark:bg-slate-800/90
        border border-slate-100 dark:border-slate-700/40
        shadow-lg shadow-slate-200/50 dark:shadow-slate-900/60">

        {/* Image with floating label */}
        <div className="relative h-52 w-full overflow-hidden group">
          <Image
            src={img} alt={name} fill sizes="100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
            placeholder="blur" blurDataURL={blurImageURL}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <Link href={url} target="_blank" rel="noopener noreferrer"
            className="absolute inset-0 z-10" />

          {/* Name over image */}
          <div className="absolute bottom-0 left-0 right-0 z-20 p-4">
            <p className="font-mono text-[9px] tracking-widest uppercase text-white/60 mb-1">
              Featured Project
            </p>
            <h3 className="text-base font-bold text-white leading-snug">
              <a href={url} target="_blank" rel="noopener noreferrer"
                className="hover:text-accent transition-colors duration-200">
                {name}
              </a>
            </h3>
          </div>
        </div>

        {/* Body */}
        <div className="p-5 space-y-4">
          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            {description}
          </p>

          {tasks && (
            <div className="space-y-2">
              <p className="font-mono text-[9px] tracking-widest uppercase text-accent/70">
                Tasks / Achievements
              </p>
              <div className="space-y-1.5">
                {tasks.split(',').map((task) => (
                  <div key={task.slice(0, 10)}
                    className="flex items-start gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span className="mt-1.5 w-1 h-1 rounded-full bg-accent/60 shrink-0" />
                    <span>{task.trim()}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="flex items-center justify-between pt-1 flex-wrap gap-2">
            <TagList tags={tags} align="left" />
            <ProjectLinks repo={repo} url={url} align="right" />
          </div>
        </div>
      </div>

    </motion.article>
  );
};

export default FeaturedProject;
