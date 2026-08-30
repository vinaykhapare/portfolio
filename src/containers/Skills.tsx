'use client';

import { skillsSection } from '@/lib/content/skills';
import { useTheme } from '@/lib/hooks/use-theme';
import { Skill, Wrapper } from '@/components';
import { getSectionAnimation } from '@/styles/animations';
import { motion } from 'framer-motion';

const Skills = () => {
  const { title, skills } = skillsSection;
  const { isDarkMode } = useTheme();

  return (
    <Wrapper id="skills" {...getSectionAnimation}>

      {/* Section label */}
      <div className="flex items-center gap-4 mb-4">
        <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-accent/70">
          03 / Skills
        </span>
        <span className="flex-1 h-px bg-slate-100 dark:bg-slate-800" />
      </div>

      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="text-center mb-16 lg:mb-20 space-y-2"
      >
        <h2 className="heading-secondary !mb-0">{title}</h2>
        <p className="font-mono text-[10px] tracking-[0.2em] uppercase
          text-slate-400 dark:text-slate-600">
          Things I work with
        </p>
      </motion.div>

      {/* Skill blocks */}
      <div className="flex flex-col">
        {skills.map(({ id, lottie, softwareSkills, points, title }, index) => (
          <motion.div
            key={id}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.05 }}
            className="relative"
          >
            {/* Ghost index watermark */}
            <span
              aria-hidden
              className="
                absolute -top-5 right-0 z-0
                font-mono font-black leading-none
                select-none pointer-events-none
                text-[clamp(3.5rem,9vw,7rem)]
                text-slate-100 dark:text-slate-800/50
              "
            >
              {String(index + 1).padStart(2, '0')}
            </span>

            <Skill
              className="odd:lg:flex-row-reverse"
              lottie={lottie[isDarkMode ? 'dark' : 'light']}
              skills={softwareSkills}
              points={points}
              title={title}
            />

            {/* Divider */}
            {index < skills.length - 1 && (
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                className="my-24 lg:my-36 flex items-center gap-4 origin-left"
              >
                <span className="flex-1 h-px bg-slate-100 dark:bg-slate-800" />
                <span className="flex gap-1.5 items-center">
                  <span className="w-1 h-1 rounded-full bg-accent/25" />
                  <span className="w-1.5 h-1.5 rounded-full bg-accent/55" />
                  <span className="w-1 h-1 rounded-full bg-accent/25" />
                </span>
                <span className="flex-1 h-px bg-slate-100 dark:bg-slate-800" />
              </motion.div>
            )}
          </motion.div>
        ))}
      </div>

    </Wrapper>
  );
};

export default Skills;