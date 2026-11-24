'use client';

import { aboutSection } from '@/lib/content/about';
import { author } from '@/lib/content/portfolio';

import { AuthorImage, Wrapper } from '@/components';

import { Icon } from '@iconify/react';
import { motion } from 'framer-motion';

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

const quickFacts = [
  {
    icon: 'solar:diploma-verified-bold-duotone',
    title: 'Education',
    desc: 'B.Tech in Computer Engineering',
    sub: 'DKTE Society’s TEI',
  },
  {
    icon: 'solar:code-circle-bold-duotone',
    title: 'Core Focus',
    desc: 'Full-Stack & Systems Architecture',
    sub: 'React, Next.js, Node, .NET',
  },
  {
    icon: 'solar:map-point-wave-bold-duotone',
    title: 'Location',
    desc: 'Maharashtra, India',
    sub: 'Available for Remote Roles',
  },
];

const About = () => {
  const { title, img, list } = aboutSection;

  return (
    <Wrapper id="about" className="relative py-24 sm:py-32">
      {/* Section Header */}
      <div className="flex items-center gap-4 mb-4">
        <span className="section-label">02 / About</span>
        <span className="flex-1 h-px bg-slate-200 dark:bg-slate-800" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="mb-14"
      >
        <h2 className="heading-secondary !mb-2">{title}</h2>
        <p className="font-mono text-xs tracking-wider uppercase text-slate-500 dark:text-slate-400">
          Background, Engineering Philosophy & Interests
        </p>
      </motion.div>

      <div className="flex flex-col lg:flex-row items-center lg:items-start gap-12 lg:gap-20">
        {/* Left Column: Bio & Highlights */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="flex-1 flex flex-col gap-6"
        >
          <motion.div variants={itemVariants} className="space-y-4 text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300">
            <p>
              Hello! I'm{' '}
              <span className="font-semibold text-slate-900 dark:text-slate-100">
                Vinay Khapare
              </span>
              , A passionate Software Developer and B.Tech graduate with a strong interest in building scalable web applications,
              developing robust backend systems, and creating efficient, user-focused software solutions.
            </p>

            <p>
              My journey began with deep curiosity about how large-scale web systems work behind the scenes.
              Today, I specialize in combining rigorous engineering with modern design principles — creating interfaces that
              feel effortlessly fast, accessible, and intuitive.
            </p>



            <p>
              I currently work as a System Engineer at{' '}
              <a
                href="https://www.tcs.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-accent hover:underline underline-offset-4"
              >
                Tata Consultancy Services (TCS)
              </a>
              . Previously, I completed my internship at{' '}
              <a
                href="https://www.maximusinfoware.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-accent hover:underline underline-offset-4"
              >
                Maximus Infoware
              </a>{' '}
              in the FinTech banking reconciliation domain and served as President of the{' '}
              <span className="font-medium text-slate-900 dark:text-slate-100">
                CodeChef Campus Chapter
              </span>
              , mentoring students in algorithms and full-stack development.
            </p>


          </motion.div>

          {/* Quick Facts Grid */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2"
          >
            {quickFacts.map(({ icon, title: factTitle, desc, sub }) => (
              <div
                key={factTitle}
                className="p-4 rounded-xl glass-card transition-all duration-300 hover:border-accent/40 hover:-translate-y-0.5"
              >
                <Icon icon={icon} width={26} height={26} className="text-accent mb-2.5" />
                <h3 className="font-heading font-semibold text-sm text-slate-900 dark:text-slate-100">
                  {factTitle}
                </h3>
                <p className="text-xs font-medium text-slate-600 dark:text-slate-300 mt-1 leading-snug">
                  {desc}
                </p>
                <p className="font-mono text-[10px] text-slate-500 dark:text-slate-400 mt-1">
                  {sub}
                </p>
              </div>
            ))}
          </motion.div>

          {/* Technologies Checklist */}
          {list && (
            <motion.div variants={itemVariants} className="pt-4 space-y-3">
              <p className="font-mono text-xs tracking-wider uppercase text-slate-500 dark:text-slate-400 font-semibold">
                {list.title}
              </p>
              <ul className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {list.items.map((tech) => (
                  <li
                    key={tech}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-100/70 dark:bg-white/[0.03] border border-slate-200/60 dark:border-white/[0.06] text-xs font-mono text-slate-700 dark:text-slate-300"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                    <span className="truncate">{tech}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </motion.div>

        {/* Right Column: Author Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="lg:w-80 shrink-0"
        >
          <AuthorImage src={img} alt={author.name} />
        </motion.div>
      </div>
    </Wrapper>
  );
};

export default About;
