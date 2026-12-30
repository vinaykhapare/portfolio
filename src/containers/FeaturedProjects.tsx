'use client';

import featuredProjectsSection from '@/lib/content/featured-projects';
import { socialLinks } from '@/lib/content/portfolio';

import { Wrapper } from '@/components';
import FeaturedProject from '@/components/ui/FeaturedProject';

import { Icon } from '@iconify/react';

const FeaturedProjects = () => {
  const { title, projects } = featuredProjectsSection;
  const [leadProject, ...indexedProjects] = projects;

  return (
    <Wrapper id="projects">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        {/* Margin Ledger Rail */}
        <div className="lg:col-span-3 space-y-4">
          <div className="space-y-2">
            <span className="ledger-index block">05</span>
            <h2 className="heading-section">{title}</h2>
            <p className="text-sm text-ink-muted">
              Full-stack web applications and developer tooling
            </p>
          </div>

          <a
            href={`${socialLinks.github}?tab=repositories`}
            target="_blank"
            rel="noopener noreferrer"
            className="group/gh inline-flex items-center gap-1.5 font-mono text-xs text-ink-secondary hover:text-accent transition-colors duration-150 ease-out"
          >
            <Icon icon="lucide:github" width={14} height={14} aria-hidden="true" />
            <span>GitHub repositories</span>
            <Icon
              icon="lucide:arrow-up-right"
              width={13}
              height={13}
              aria-hidden="true"
              className="transition-transform duration-150 ease-out group-hover/gh:translate-x-0.5 group-hover/gh:-translate-y-0.5"
            />
          </a>
        </div>

        {/* Tiered Project Column */}
        <div className="lg:col-span-9 space-y-10">
          {leadProject && (
            <FeaturedProject
              variant="lead"
              index={0}
              {...leadProject}
            />
          )}

          {indexedProjects.length > 0 && (
            <div className="border-t border-b border-line divide-y divide-line">
              {indexedProjects.map((project, i) => (
                <FeaturedProject
                  key={project.id}
                  variant="index"
                  index={i + 1}
                  {...project}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </Wrapper>
  );
};

export default FeaturedProjects;
