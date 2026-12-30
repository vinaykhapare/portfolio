'use client';

import { footerSection } from '@/lib/content/footer';
import { author, socialLinks } from '@/lib/content/portfolio';

import { Icon } from '@iconify/react';

const footerChannels = [
  { label: 'GitHub', href: socialLinks.github },
  { label: 'LinkedIn', href: socialLinks.linkedin },
  { label: 'X', href: socialLinks.twitter },
];

const Footer = () => {
  return (
    <footer className="border-t border-line bg-bg">
      <div className="mx-auto flex max-w-6xl flex-col sm:flex-row sm:items-center sm:justify-between gap-4 px-5 sm:px-8 md:px-12 py-8">
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
          <a
            href={footerSection.link}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-ink hover:text-accent transition-colors duration-150 ease-out"
          >
            {footerSection.title}
          </a>
          <span className="font-mono text-xs text-ink-muted">
            {author.location}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-5">
          {footerChannels.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="group/link inline-flex items-center gap-1 font-mono text-xs text-ink-muted hover:text-ink transition-colors duration-150 ease-out"
            >
              <span>{label}</span>
              <Icon
                icon="lucide:arrow-up-right"
                width={12}
                height={12}
                aria-hidden="true"
                className="transition-transform duration-150 ease-out group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
              />
            </a>
          ))}

          <a
            href="#hero"
            aria-label="Back to top"
            className="group/top inline-flex items-center gap-1 font-mono text-xs text-ink-muted hover:text-accent transition-colors duration-150 ease-out"
          >
            <span>Top</span>
            <Icon
              icon="lucide:arrow-up"
              width={12}
              height={12}
              aria-hidden="true"
              className="transition-transform duration-150 ease-out group-hover/top:-translate-y-0.5"
            />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
