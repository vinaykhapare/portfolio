'use client';

import { author } from '@/lib/content/portfolio';

import { Sidebar } from '@/components';

import { Icon } from '@iconify/react';
import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';

const Email = () => {
  const [copied, setCopied] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const handleCopyEmail = async (e: React.MouseEvent) => {
    e.preventDefault();
    try {
      await navigator.clipboard.writeText(author.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${author.email}`;
    }
  };

  return (
    <Sidebar side="right" aria-label="Email link sidebar">
      <div 
        className="group relative flex flex-col items-center gap-4"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Floating Dynamic Tooltip / Copy Feedback Toast */}
        <AnimatePresence>
          {(isHovered || copied) && (
            <motion.div
              initial={{ opacity: 0, x: -12, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -8, scale: 0.9 }}
              transition={{ type: 'spring', stiffness: 400, damping: 22 }}
              className={`
                pointer-events-none absolute right-full mr-4 top-1/2 -translate-y-1/2 z-30
                flex items-center gap-1.5 px-3 py-1.5 rounded-lg
                font-mono text-[10px] font-semibold tracking-wider uppercase
                shadow-xl backdrop-blur-md whitespace-nowrap border
                ${
                  copied
                    ? 'bg-emerald-950/90 border-emerald-500/40 text-emerald-400'
                    : 'bg-slate-900/90 dark:bg-slate-100/90 border-slate-700/50 dark:border-slate-300/50 text-slate-200 dark:text-slate-900'
                }
              `}
            >
              <Icon
                icon={copied ? 'solar:check-circle-bold' : 'solar:copy-linear'}
                width={13}
                height={13}
                className={copied ? 'text-emerald-400' : 'text-accent'}
              />
              <span>{copied ? 'Copied to Clipboard!' : 'Click to Copy Email'}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Vertical Email Link Trigger */}
        <motion.a
          href={`mailto:${author.email}`}
          onClick={handleCopyEmail}
          aria-label={`Copy or mail ${author.name} at ${author.email}`}
          className="
            relative flex items-center justify-center p-2 rounded-xl
            [writing-mode:vertical-lr]
            font-mono text-[11px] font-medium tracking-[0.22em]
            text-slate-500 dark:text-slate-400
            hover:text-accent dark:hover:text-accent
            transition-colors duration-300
            focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent
          "
          whileHover={{ y: -6 }}
          whileTap={{ scale: 0.96 }}
          transition={{ type: 'spring', stiffness: 380, damping: 20 }}
        >
          {/* Subtle Backplate Glow */}
          <span className="pointer-events-none absolute inset-0 rounded-xl bg-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm" />

          <span className="relative z-10 transition-transform duration-300">
            {author.email}
          </span>
        </motion.a>

        {/* Dynamic Animated Line Anchor */}
        <div className="relative w-px h-24 bg-slate-300 dark:bg-slate-800 overflow-hidden rounded-full">
          <motion.div
            className="absolute top-0 w-full bg-accent shadow-[0_0_8px_rgba(56,189,248,0.8)]"
            initial={{ height: '35%' }}
            animate={{ height: isHovered ? '100%' : '35%' }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          />
        </div>
      </div>
    </Sidebar>
  );
};

export default Email;