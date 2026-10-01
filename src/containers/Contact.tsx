'use client';

import { contactSection } from '@/lib/content/contact';
import { author, socialLinks } from '@/lib/content/portfolio';

import { Wrapper } from '@/components';

import { Icon } from '@iconify/react';
import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
};

const Contact = () => {
  const { subtitle, title, paragraphs, link } = contactSection;
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(author.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback
      window.location.href = link;
    }
  };

  return (
    <Wrapper
      id="contact"
      className="relative max-w-2xl mx-auto text-center py-24 sm:py-32 px-4 sm:px-6"
    >
      {/* Ambient Radial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[540px] h-[540px] rounded-full bg-accent/10 blur-[130px] dark:bg-accent/[0.08]"
      />

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        className="relative z-10 flex flex-col items-center gap-6"
      >
        {/* Section Indicator */}
        <motion.div variants={item} className="flex items-center gap-3">
          <span className="w-8 h-px bg-slate-300 dark:bg-slate-700" />
          <span className="section-label">06 / Contact</span>
          <span className="w-8 h-px bg-slate-300 dark:bg-slate-700" />
        </motion.div>

        {/* Subtitle */}
        <motion.p
          variants={item}
          className="font-mono text-xs uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400 font-medium"
        >
          {subtitle}
        </motion.p>

        {/* Heading */}
        <motion.h2
          variants={item}
          className="font-heading text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50"
        >
          {title}
        </motion.h2>

        {/* Paragraphs */}
        <motion.div variants={item} className="space-y-3 max-w-lg">
          {paragraphs.map((paragraph, i) => (
            <p
              key={i}
              className="text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300"
            >
              {paragraph}
            </p>
          ))}
        </motion.div>

        {/* Interactive CTA Buttons Row */}
        <motion.div variants={item} className="flex flex-wrap items-center justify-center gap-4 pt-4">
          {/* Primary Mailto Link (No target=_blank to prevent empty browser tab) */}
          <motion.a
            href={link}
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="
              inline-flex items-center gap-2.5
              px-8 py-3.5 rounded-xl
              font-mono text-sm tracking-wide font-semibold
              bg-accent text-white
              shadow-lg shadow-accent/25
              hover:shadow-xl hover:shadow-accent/40
              hover:bg-accent/90
              transition-all duration-200 ease-out
            "
          >
            <Icon icon="solar:letter-bold" width={18} height={18} />
            <span>Say Hello</span>
            <span>↗</span>
          </motion.a>

          {/* Copy Email Button */}
          <motion.button
            type="button"
            onClick={handleCopyEmail}
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="
              inline-flex items-center gap-2
              px-6 py-3.5 rounded-xl
              font-mono text-sm tracking-wide font-medium
              glass-card
              text-slate-800 dark:text-slate-200
              hover:border-accent/40
              transition-all duration-200 ease-out
            "
          >
            <Icon
              icon={copied ? 'solar:check-circle-bold' : 'solar:copy-linear'}
              width={18}
              height={18}
              className={copied ? 'text-emerald-500' : 'text-accent'}
            />
            <span>{copied ? 'Copied to Clipboard!' : 'Copy Email'}</span>
          </motion.button>
        </motion.div>

        {/* Copied Feedback Toast */}
        <AnimatePresence>
          {copied && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.9 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 font-mono text-xs"
            >
              <Icon icon="solar:verified-check-bold" width={16} height={16} />
              <span>{author.email} copied!</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Direct Social Links */}
        <motion.div variants={item} className="pt-6 flex items-center justify-center gap-3">
          <a
            href={socialLinks.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Connect on LinkedIn"
            className="p-3 rounded-xl glass-card text-slate-500 hover:text-accent hover:border-accent/40 transition-all duration-200"
          >
            <Icon icon="lucide:linkedin" width={20} height={20} />
          </a>
          <a
            href={socialLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Follow on GitHub"
            className="p-3 rounded-xl glass-card text-slate-500 hover:text-accent hover:border-accent/40 transition-all duration-200"
          >
            <Icon icon="tabler:brand-github" width={20} height={20} />
          </a>
          <a
            href={socialLinks.twitter}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Follow on Twitter / X"
            className="p-3 rounded-xl glass-card text-slate-500 hover:text-accent hover:border-accent/40 transition-all duration-200"
          >
            <Icon icon="hugeicons:new-twitter" width={20} height={20} />
          </a>
        </motion.div>

        {/* Response Guarantee Note */}
        <motion.p variants={item} className="font-mono text-xs text-slate-500 dark:text-slate-400 pt-2">
          ⚡ Typically responding within 24 hours
        </motion.p>
      </motion.div>
    </Wrapper>
  );
};

export default Contact;