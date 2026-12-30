'use client';

import { FeaturedProjectType } from '@/lib/types';

import LiveWebsitePreview from './LiveWebsitePreview';
import { Icon } from '@iconify/react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useState } from 'react';

interface Props extends FeaturedProjectType {
  index: number;
  variant?: 'lead' | 'index';
}

const LEDGER_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const ProjectSpecs = ({
  problem,
  implementation,
  outcome,
}: {
  problem: string;
  implementation: string;
  outcome: string;
}) => (
  <dl className="space-y-3 text-sm leading-relaxed max-w-[60ch]">
    <div className="space-y-0.5">
      <dt className="font-mono text-xs text-ink-muted">Problem</dt>
      <dd className="text-ink-secondary">{problem}</dd>
    </div>
    <div className="space-y-0.5">
      <dt className="font-mono text-xs text-ink-muted">Implementation</dt>
      <dd className="text-ink-secondary">{implementation}</dd>
    </div>
    <div className="space-y-0.5">
      <dt className="font-mono text-xs text-ink-muted">Outcome</dt>
      <dd className="text-ink-secondary">{outcome}</dd>
    </div>
  </dl>
);

const FeaturedProject = ({
  id,
  name,
  category,
  year,
  url,
  repo,
  problem,
  implementation,
  outcome,
  tags,
  index,
  variant = 'index',
}: Props) => {
  const [showPreview, setShowPreview] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const indexLabel = `0${index + 1}`;
  const previewSrc = `/previews/${id}.webp`;

  if (variant === 'lead') {
    return (
      <article
        aria-label={`Lead project: ${name}`}
        className="ledger-surface p-6 sm:p-8 hover:border-line-strong focus-within:border-accent transition-colors duration-200 ease-out"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-5">
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-ink-muted tabular-nums">
              <span className="text-accent font-medium">{indexLabel}</span>
              <span aria-hidden="true">/</span>
              <span>{category}</span>
              <span aria-hidden="true">/</span>
              <span>{year}</span>
            </div>

            <h3 className="heading-entry text-2xl">
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="group/title inline-flex items-center gap-1.5 hover:text-accent transition-colors duration-150 ease-out"
              >
                <span>{name}</span>
                <Icon
                  icon="lucide:arrow-up-right"
                  width={18}
                  height={18}
                  aria-hidden="true"
                  className="transition-transform duration-150 ease-out group-hover/title:translate-x-0.5 group-hover/title:-translate-y-0.5"
                />
              </a>
            </h3>

            <ProjectSpecs
              problem={problem}
              implementation={implementation}
              outcome={outcome}
            />

            <ul className="flex flex-wrap gap-1.5 pt-1" aria-label="Technologies used">
              {tags.map((tag) => (
                <li
                  key={tag}
                  className="px-2.5 py-1 rounded bg-surface-recessed font-mono text-xs text-ink-secondary"
                >
                  {tag}
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  group/cta inline-flex items-center gap-1.5 h-9 px-4 rounded-lg
                  bg-accent text-accent-ink text-sm font-medium
                  hover:opacity-90 active:scale-[0.98]
                  transition-[opacity,transform] duration-150 ease-out
                "
              >
                <span>Live deployment</span>
                <Icon
                  icon="lucide:arrow-up-right"
                  width={15}
                  height={15}
                  aria-hidden="true"
                  className="transition-transform duration-150 ease-out group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5"
                />
              </a>

              {repo && (
                <a
                  href={repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    inline-flex items-center gap-1.5 h-9 px-4 rounded-lg
                    bg-surface border border-line text-sm font-medium text-ink
                    hover:border-line-strong active:scale-[0.98]
                    transition-[border-color,transform] duration-150 ease-out
                  "
                >
                  <Icon icon="lucide:github" width={15} height={15} aria-hidden="true" className="text-ink-muted" />
                  <span>Source</span>
                </a>
              )}
            </div>
          </div>

          <div className="lg:col-span-7 w-full">
            <LiveWebsitePreview
              url={url}
              previewSrc={previewSrc}
              title={name}
              priority
            />
          </div>
        </div>
      </article>
    );
  }

  return (
    <article
      aria-label={`Project: ${name}`}
      className="
        group/row relative py-8 first:pt-6 pl-4 -ml-4
        border-l-2 border-transparent hover:border-accent focus-within:border-accent
        transition-colors duration-150 ease-out
      "
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-4 space-y-2">
          <div className="flex items-center gap-2 font-mono text-xs text-ink-muted tabular-nums">
            <span className="font-medium text-ink-muted group-hover/row:text-accent group-focus-within/row:text-accent transition-colors duration-150 ease-out">
              {indexLabel}
            </span>
            <span aria-hidden="true">/</span>
            <span>{year}</span>
            <span aria-hidden="true">/</span>
            <span>{category}</span>
          </div>

          <h3 className="heading-entry">
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="group/title inline-flex items-center gap-1.5 hover:text-accent transition-colors duration-150 ease-out"
            >
              <span>{name}</span>
              <Icon
                icon="lucide:arrow-up-right"
                width={16}
                height={16}
                aria-hidden="true"
                className="text-ink-muted group-hover/row:text-accent transition-[color,transform] duration-150 ease-out group-hover/row:translate-x-0.5 group-hover/row:-translate-y-0.5 group-hover/title:translate-x-0.5 group-hover/title:-translate-y-0.5"
              />
            </a>
          </h3>

          <ul className="flex flex-wrap gap-1.5 pt-2" aria-label="Technologies used">
            {tags.map((tag) => (
              <li
                key={tag}
                className="px-2 py-0.5 rounded bg-surface-recessed font-mono text-xs text-ink-secondary"
              >
                {tag}
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-8 space-y-4">
          <ProjectSpecs
            problem={problem}
            implementation={implementation}
            outcome={outcome}
          />

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => setShowPreview((p) => !p)}
              aria-expanded={showPreview}
              aria-controls={`preview-drawer-${indexLabel}`}
              className={`
                inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg
                border text-xs font-mono cursor-pointer
                transition-[background-color,border-color,color] duration-150 ease-out
                ${
                  showPreview
                    ? 'bg-accent-subtle border-accent/40 text-accent font-medium'
                    : 'bg-surface border-line text-ink hover:border-line-strong'
                }
              `}
            >
              <Icon
                icon="lucide:chevron-down"
                width={14}
                height={14}
                aria-hidden="true"
                className={`transition-transform duration-200 ease-out ${
                  showPreview ? 'rotate-180 text-accent' : 'text-ink-muted'
                }`}
              />
              <span>{showPreview ? 'Hide preview' : 'Preview'}</span>
            </button>

            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="group/link inline-flex items-center gap-1 font-mono text-xs text-ink-secondary hover:text-accent transition-colors duration-150 ease-out"
            >
              <span>Open site</span>
              <Icon
                icon="lucide:arrow-up-right"
                width={13}
                height={13}
                aria-hidden="true"
                className="transition-transform duration-150 ease-out group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
              />
            </a>

            {repo && (
              <a
                href={repo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-xs text-ink-secondary hover:text-accent transition-colors duration-150 ease-out"
              >
                <Icon icon="lucide:github" width={13} height={13} aria-hidden="true" />
                <span>Source</span>
              </a>
            )}
          </div>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {showPreview && (
          <motion.div
            id={`preview-drawer-${indexLabel}`}
            initial={prefersReducedMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.2,
              ease: LEDGER_EASE,
            }}
            className="overflow-hidden"
          >
            <div className="pt-6">
              <LiveWebsitePreview
                url={url}
                previewSrc={previewSrc}
                title={name}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  );
};

export default FeaturedProject;
