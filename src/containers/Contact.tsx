'use client';

import { contactSection } from '@/lib/content/contact';
import { author, socialLinks } from '@/lib/content/portfolio';

import { Wrapper } from '@/components';

import { Icon } from '@iconify/react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useState } from 'react';

const contactLinks = [
  { label: 'GitHub', handle: '@vinaykhapare', href: socialLinks.github },
  { label: 'LinkedIn', handle: 'vinay-khapare', href: socialLinks.linkedin },
  { label: 'X', handle: '@khaparevinay', href: socialLinks.twitter },
];

const LEDGER_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const Contact = () => {
  const { subtitle, title, paragraphs, link } = contactSection;
  const [copied, setCopied] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(author.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = link;
    }
  };

  return (
    <Wrapper id="contact">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        {/* Margin Ledger Rail */}
        <div className="lg:col-span-3 space-y-2">
          <span className="ledger-index block">06</span>
          <h2 className="heading-section">{title}</h2>
          {subtitle && <p className="text-sm text-ink-muted leading-relaxed">{subtitle}</p>}
        </div>

        {/* Main Content Column */}
        <div className="lg:col-span-9 space-y-6">
          <div className="ledger-surface p-6 sm:p-8 space-y-6">
            <div className="space-y-3 max-w-[56ch]">
              {paragraphs.map((paragraph, i) => (
                <p
                  key={i}
                  className="text-base leading-relaxed text-ink-secondary"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={link}
                className="
                  inline-flex items-center gap-2 h-11 px-5 rounded-lg
                  bg-accent text-accent-ink text-sm font-medium
                  hover:opacity-90 active:scale-[0.98]
                  transition-[opacity,transform] duration-150 ease-out
                "
              >
                <Icon icon="lucide:mail" width={16} height={16} aria-hidden="true" />
                <span>Send email</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-live="polite"
                className={`
                  inline-flex items-center gap-2 h-11 px-5 rounded-lg
                  bg-bg border text-sm font-medium cursor-pointer
                  active:scale-[0.98]
                  transition-[border-color,background-color,color,transform] duration-150 ease-out
                  ${
                    copied
                      ? 'border-accent text-accent'
                      : 'border-line text-ink hover:border-line-strong'
                  }
                `}
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={copied ? 'copied' : 'idle'}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
                    transition={{ duration: prefersReducedMotion ? 0 : 0.15, ease: LEDGER_EASE }}
                    className="inline-flex items-center gap-2"
                  >
                    <Icon
                      icon={copied ? 'lucide:check' : 'lucide:copy'}
                      width={16}
                      height={16}
                      aria-hidden="true"
                      className={copied ? 'text-accent' : 'text-ink-muted'}
                    />
                    <span>{copied ? 'Copied to clipboard' : author.email}</span>
                  </motion.span>
                </AnimatePresence>
              </button>
            </div>

            <div className="pt-5 border-t border-line grid grid-cols-1 sm:grid-cols-3 gap-4">
              {contactLinks.map(({ label, handle, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/link flex items-center justify-between px-3.5 py-2.5 rounded-lg bg-bg border border-line hover:border-line-strong transition-colors duration-150 ease-out"
                >
                  <div>
                    <span className="block font-mono text-xs text-ink-muted">
                      {label}
                    </span>
                    <span className="block text-sm font-medium text-ink group-hover/link:text-accent transition-colors duration-150">
                      {handle}
                    </span>
                  </div>
                  <Icon
                    icon="lucide:arrow-up-right"
                    width={14}
                    height={14}
                    aria-hidden="true"
                    className="text-ink-muted group-hover/link:text-accent transition-[color,transform] duration-150 ease-out group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Wrapper>
  );
};

export default Contact;
