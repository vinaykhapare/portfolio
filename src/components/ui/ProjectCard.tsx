'use client';

import { ProjectType } from '@/lib/types';
import { blurImageURL } from '@/lib/utils/config';
import { Icon } from '@iconify/react';
import { motion, MotionProps } from 'framer-motion';
import Image from 'next/image';

const ProjectCard = ({
  name,
  url,
  repo,
  year,
  img,
  tags,
  ...rest
}: ProjectType & MotionProps) => {
  return (
    <motion.article
      {...rest}
      aria-label={`Project: ${name}`}
      className="w-full max-w-[360px] group"
    >
      <div
        role="button"
        tabIndex={0}
        onClick={(e) => {
          if ((e.target as HTMLElement).closest('a')) return;
          window.open(url, '_blank', 'noopener,noreferrer');
        }}
        onKeyDown={(e) => {
          if (e.key === 'Enter') window.open(url, '_blank', 'noopener,noreferrer');
        }}
        className="
          relative w-full rounded-2xl overflow-hidden cursor-pointer
          bg-white dark:bg-slate-800/90
          border border-slate-100 dark:border-slate-700/40
          shadow-md shadow-slate-200/50 dark:shadow-slate-900/50
          hover:shadow-xl hover:shadow-slate-200/60 dark:hover:shadow-slate-900/70
          hover:-translate-y-1
          transition-all duration-300 ease-out
        "
      >
        {/* Image */}
        <div className="relative h-[200px] w-full overflow-hidden">
          <Image
            src={img}
            alt={name}
            fill
            sizes="360px"
            placeholder="blur"
            blurDataURL={blurImageURL}
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          <div
            className="
            absolute bottom-3 left-3
            font-mono text-[10px] tracking-widest uppercase
            text-white/90 bg-black/40 backdrop-blur-sm
            px-2 py-0.5 rounded-full
            translate-y-2 opacity-0
            group-hover:translate-y-0 group-hover:opacity-100
            transition-all duration-300 ease-out
          "
          >
            {year}
          </div>
        </div>

        {/* Body */}
        <div className="p-4 space-y-3">

          <div className="flex flex-wrap gap-1.5">
            {tags.map((tag) => (
              <span
                key={tag}
                className="font-mono text-[9px] tracking-widest uppercase px-2 py-0.5 rounded-full bg-accent/8 border border-accent/20 text-accent"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="flex items-start justify-between gap-2">
            <h4
              className="font-semibold text-sm capitalize leading-snug
              text-slate-900 dark:text-slate-100
              group-hover:text-accent transition-colors duration-200"
            >
              {name}
            </h4>

            <div className="flex items-center gap-2 shrink-0">
              {repo && (
                <a
                  href={repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${name} source on GitHub`}
                  onClick={(e) => e.stopPropagation()}
                  className="text-slate-400 hover:text-accent transition-colors duration-200"
                >
                  <Icon icon="tabler:brand-github" width={18} height={18} />
                </a>
              )}

              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${name}`}
                onClick={(e) => e.stopPropagation()}
                className="text-slate-400 hover:text-accent transition-colors duration-200"
              >
                <Icon icon="ci:external-link" width={18} height={18} />
              </a>
            </div>
          </div>

          <div className="h-px w-0 group-hover:w-full bg-accent/40 rounded-full transition-[width] duration-500 ease-out" />
        </div>
      </div>
    </motion.article>
  );
};

export default ProjectCard;