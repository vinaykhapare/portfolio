'use client';

import { aboutSection } from '@/lib/content/about';
import { author } from '@/lib/content/portfolio';
import { getId } from '@/lib/utils/helper';
import { AuthorImage, Link, ListItem, Wrapper } from '@/components';
import { getSectionAnimation } from '@/styles/animations';
import { motion } from 'framer-motion';

/* ─── Google Fonts import (add to your global CSS or layout.tsx head instead) ──
   @import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;1,9..40,300&family=DM+Mono:wght@400;500&display=swap');
   ──────────────────────────────────────────────────────────────────────────── */

/* ─── Variants ──────────────────────────────────────────────────────────────── */
const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.08 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 22, filter: 'blur(4px)' },
  show: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

const slideIn = {
  hidden: { opacity: 0, x: 36 },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.18 },
  },
};

/* ─── Skill pill ────────────────────────────────────────────────────────────── */
function SkillPill({ children }: { children: React.ReactNode }) {
  return (
    <motion.li
      variants={fadeUp}
      className="
        flex items-center gap-2
        font-['DM_Mono',monospace] text-[11.5px] tracking-wide
        text-slate-500 dark:text-slate-400
      "
    >
      <span
        className="
          w-1 h-1 rounded-full flex-shrink-0
          bg-gradient-to-br from-violet-400 to-cyan-400
        "
      />
      {children}
    </motion.li>
  );
}

/* ─── Component ─────────────────────────────────────────────────────────────── */
const About = () => {
  const { title, img, list } = aboutSection;

  return (
    <Wrapper id="about" {...getSectionAnimation}>
      {/* ── Section label ── */}
      <motion.div
        initial={{ opacity: 0, x: -12 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="flex items-center gap-4 mb-5"
      >
        <span
          className="
            font-['DM_Mono',monospace] text-[10px] tracking-[0.22em] uppercase
            text-violet-400/80 dark:text-violet-400/70
          "
        >
          02 — About
        </span>
        <span className="flex-1 h-px bg-gradient-to-r from-violet-300/40 via-slate-200/60 to-transparent dark:from-violet-500/20 dark:via-slate-700/40" />
      </motion.div>

      {/* ── Heading ── */}
      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="
          font-['Instrument_Serif',serif] italic
          text-[clamp(2.4rem,5.5vw,3.8rem)] leading-[1.1]
          tracking-[-0.02em]
          text-slate-900 dark:text-slate-50
          mb-16
        "
      >
        {title}
      </motion.h2>

      <main className="flex flex-col items-center gap-16 lg:items-start lg:flex-row lg:gap-24">
        {/* ── Text block ── */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="flex flex-col gap-6 lg:w-3/5"
        >
          {/* Bio paragraphs */}
          <motion.p
            variants={fadeUp}
            className="
              font-['DM_Sans',sans-serif] font-light
              text-[clamp(1rem,1.65vw,1.08rem)] leading-[1.95]
              text-slate-600 dark:text-slate-400
            "
          >
            Hi, I'm{' '}
            <span
              className="
                font-['Instrument_Serif',serif] italic not-italic
                font-normal text-[1.15em]
                text-slate-900 dark:text-slate-100
              "
            >
              Vinay Khapare
            </span>
            , a final-year B.Tech student at{' '}
            <Link
              href="https://www.dkte.ac.in/"
              target="_blank"
              className="
                relative inline-block font-medium text-violet-500 dark:text-violet-400
                after:absolute after:left-0 after:-bottom-[1px]
                after:h-[1.5px] after:w-0 after:rounded-full
                after:bg-gradient-to-r after:from-violet-400 after:to-cyan-400
                after:transition-[width] after:duration-300
                hover:after:w-full
              "
            >
              DKTE College of Engineering
            </Link>
            .
          </motion.p>

          <motion.p
            variants={fadeUp}
            className="
              font-['DM_Sans',sans-serif] font-light
              text-[clamp(1rem,1.65vw,1.08rem)] leading-[1.95]
              text-slate-600 dark:text-slate-400
            "
          >
            I'm an{' '}
            <em className="font-['Instrument_Serif',serif] not-italic text-[1.08em] text-slate-700 dark:text-slate-300">
              artist at heart
            </em>{' '}
            and a full-stack web developer by obsession — always chasing the
            next stack worth learning.
          </motion.p>

          <motion.p
            variants={fadeUp}
            className="
              font-['DM_Sans',sans-serif] font-light
              text-[clamp(1rem,1.65vw,1.08rem)] leading-[1.95]
              text-slate-600 dark:text-slate-400
            "
          >
            My current focus is deepening my craft while building products that
            sit at the intersection of design and engineering.
          </motion.p>

          {/* Divider */}
          <motion.div
            variants={fadeUp}
            className="h-px w-16 bg-gradient-to-r from-violet-400/50 to-transparent rounded-full mt-1"
          />

          {/* Skills list */}
          {list && (
            <motion.div variants={fadeUp} className="mt-1">
              <p
                className="
                  font-['DM_Mono',monospace] text-[10px] tracking-[0.22em] uppercase
                  text-slate-400 dark:text-slate-500 mb-5
                "
              >
                {list.title}
              </p>
              <motion.ul
                variants={container}
                className="grid grid-cols-2 gap-x-8 gap-y-3 w-full sm:w-4/5"
              >
                {list.items.map((skill) => (
                  <SkillPill key={getId()}>{skill}</SkillPill>
                ))}
              </motion.ul>
            </motion.div>
          )}
        </motion.div>

        {/* ── Author image ── */}
        <motion.div
          variants={slideIn}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          className="relative flex-shrink-0 group"
        >
          {/* Decorative grid dot pattern */}
          <svg
            aria-hidden
            className="absolute -top-4 -left-4 w-20 h-20 opacity-20 dark:opacity-10 pointer-events-none"
            viewBox="0 0 80 80"
          >
            {Array.from({ length: 5 }).map((_, row) =>
              Array.from({ length: 5 }).map((_, col) => (
                <circle
                  key={`${row}-${col}`}
                  cx={col * 16 + 8}
                  cy={row * 16 + 8}
                  r="1.5"
                  className="fill-violet-400 dark:fill-violet-500"
                />
              ))
            )}
          </svg>

          {/* Offset accent frame — slides in on hover */}
          <div
            aria-hidden
            className="
              absolute inset-0 rounded-2xl
              bg-gradient-to-br from-violet-400/20 to-cyan-400/10
              translate-x-[18px] translate-y-[18px]
              group-hover:translate-x-[10px] group-hover:translate-y-[10px]
              transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]
            "
          />

          {/* Thin border frame */}
          <div
            aria-hidden
            className="
              absolute inset-0 rounded-2xl
              border border-violet-300/40 dark:border-violet-500/25
              translate-x-[10px] translate-y-[10px]
              group-hover:translate-x-[5px] group-hover:translate-y-[5px]
              transition-transform duration-600 ease-[cubic-bezier(0.16,1,0.3,1)]
            "
          />

          {/* Image container */}
          <div
            className="
              relative z-10 rounded-2xl overflow-hidden
              ring-1 ring-slate-200/70 dark:ring-slate-700/40
              shadow-2xl shadow-violet-200/30 dark:shadow-violet-900/30
            "
          >
            {/* Gradient overlay on hover */}
            <div
              className="
                absolute inset-0 z-10
                bg-gradient-to-t from-violet-950/30 via-transparent to-transparent
                opacity-0 group-hover:opacity-100
                transition-opacity duration-500
              "
            />
            <AuthorImage src={img} alt={author.name} />
          </div>

          {/* Corner accent pill */}
          <div
            aria-hidden
            className="
              absolute -bottom-2 -right-2 z-20
              w-4 h-4 rounded-full bg-accent
              ring-4 ring-white dark:ring-slate-950
              opacity-0 scale-50
              group-hover:opacity-100 group-hover:scale-100
              transition-all duration-300 ease-out
            "
          />
        </motion.div>
      </main>
    </Wrapper>
  );
};

export default About;
