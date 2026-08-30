'use client';

import { contactSection } from '@/lib/content/contact';
import { Wrapper } from '@/components';
import { getSectionAnimation } from '@/styles/animations';
import { motion } from 'framer-motion';

// ─── Stagger container ────────────────────────────────────────────────────────
const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

// ─── Component ────────────────────────────────────────────────────────────────
const Contact = () => {
  const { subtitle, title, paragraphs, link } = contactSection;

  return (
    <Wrapper
      id="contact"
      className="relative max-w-xl mx-auto text-center py-24 md:py-36 mb-16 md:mb-28 px-6"
      {...getSectionAnimation}
    >
      {/* Ambient glow */}
      <div
        aria-hidden
        className="
          pointer-events-none absolute top-1/2 left-1/2
          -translate-x-1/2 -translate-y-1/2
          w-[520px] h-[520px] rounded-full
          bg-accent/[0.06] blur-[110px]
        "
      />

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        className="relative z-10 flex flex-col items-center gap-6"
      >
        {/* Decorative rule */}
        <motion.div variants={item} className="flex items-center gap-3">
          <span className="w-10 h-px bg-slate-200 dark:bg-slate-700" />
          <span className="w-1.5 h-1.5 rounded-full bg-accent/50" />
          <span className="w-10 h-px bg-slate-200 dark:bg-slate-700" />
        </motion.div>

        {/* Subtitle */}
        <motion.p
          variants={item}
          className="font-mono text-[10px] tracking-[0.2em] uppercase text-accent/80"
        >
          {subtitle}
        </motion.p>

        {/* Heading */}
        <motion.h2
          variants={item}
          className="
            text-[clamp(2rem,5vw,3rem)] font-extrabold
            tracking-tight leading-[1.1]
            text-slate-900 dark:text-slate-100
          "
        >
          {title}
        </motion.h2>

        {/* Paragraphs */}
        <motion.div variants={item} className="space-y-3 max-w-md">
          {paragraphs.map((paragraph, i) => (
            <p
              key={i}
              className="
                text-[clamp(0.9rem,1.5vw,1rem)] leading-relaxed
                text-slate-500 dark:text-slate-400
              "
            >
              {paragraph}
            </p>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div variants={item}>
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="
              group inline-flex items-center gap-2.5
              px-8 py-3.5 rounded-xl
              font-mono text-sm tracking-wide font-semibold
              bg-accent text-white
              shadow-lg shadow-accent/20
              hover:shadow-xl hover:shadow-accent/30
              hover:bg-accent/90 active:scale-[0.97]
              transition-all duration-200 ease-out
            "
          >
            Say Hello
            <span
              className="
                inline-block text-base leading-none
                transition-transform duration-200
                group-hover:translate-x-0.5 group-hover:-translate-y-0.5
              "
            >
              ↗
            </span>
          </a>
        </motion.div>

        {/* Section index footer */}
        <motion.div
          variants={item}
          className="mt-8 flex flex-col items-center gap-2"
        >
          <div className="flex items-center gap-3">
            <span className="w-6 h-px bg-slate-200 dark:bg-slate-800" />
            <span
              className="
              font-mono text-[9px] tracking-[0.2em] uppercase
              text-slate-300 dark:text-slate-700
            "
            >
              06 / Contact
            </span>
            <span className="w-6 h-px bg-slate-200 dark:bg-slate-800" />
          </div>

          <p
            className="
            font-mono text-[9px] tracking-[0.18em] uppercase
            text-slate-200 dark:text-slate-800
          "
          >
            Built by Vinay Khapare
          </p>
        </motion.div>
      </motion.div>
    </Wrapper>
  );
};

export default Contact;