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
        className="
          relative w-full rounded-2xl overflow-hidden
          glass-card
          hover:border-accent/40
          hover:shadow-xl hover:shadow-accent/5
          hover:-translate-y-1.5
          transition-all duration-300 ease-out
        "
      >
        {/* Image Preview */}
        <div className="relative h-[200px] w-full overflow-hidden">
          <Image
            src={img}
            alt={`${name} preview`}
            fill
            sizes="360px"
            placeholder="blur"
            blurDataURL={blurImageURL}
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity duration-300" />

          {/* Year Badge */}
          <div className="absolute bottom-3 left-3 font-mono text-[10px] tracking-wider uppercase text-white/90 bg-black/50 backdrop-blur-md px-2.5 py-0.5 rounded-full border border-white/10">
            {year}
          </div>
        </div>

        {/* Content */}
        <div className="p-5 space-y-3">
          <div className="flex flex-wrap gap-1.5">
            {tags.map((tag) => (
              <span
                key={tag}
                className="font-mono text-[9px] tracking-wider uppercase px-2 py-0.5 rounded-md bg-accent/10 border border-accent/20 text-accent font-medium"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="flex items-start justify-between gap-2 pt-1">
            <h4 className="font-heading font-semibold text-base text-slate-900 dark:text-slate-100 group-hover:text-accent transition-colors duration-200">
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline underline-offset-4"
              >
                {name}
              </a>
            </h4>

            <div className="flex items-center gap-2 shrink-0">
              {repo && (
                <a
                  href={repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${name} source on GitHub`}
                  className="p-1 rounded-lg text-slate-400 hover:text-accent hover:bg-slate-100 dark:hover:bg-white/5 transition-colors duration-200"
                >
                  <Icon icon="tabler:brand-github" width={18} height={18} />
                </a>
              )}

              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${name}`}
                className="p-1 rounded-lg text-slate-400 hover:text-accent hover:bg-slate-100 dark:hover:bg-white/5 transition-colors duration-200"
              >
                <Icon icon="solar:arrow-right-up-linear" width={18} height={18} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
};

export default ProjectCard;