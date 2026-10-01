'use client';

import { SoftwareSkillType } from '@/lib/types';

import { ListItem, SkillIcon } from '@/components';
import { DynamicShowLottie } from '@/components/dynamic/Dynamic';

import { motion, MotionProps } from 'framer-motion';

type Props = {
  lottie?: any;
  title: string;
  points: string[];
  skills: SoftwareSkillType[];
  className?: string;
} & MotionProps;

const Skill = ({
  lottie,
  title,
  skills,
  points,
  className = '',
  ...rest
}: Props) => {
  return (
    <motion.div
      className={`flex flex-col lg:flex-row items-center gap-10 lg:gap-16 ${className}`}
      {...rest}
    >
      {/* ── Left: text + icons ───────────────────────── */}
      <div className="flex flex-col gap-10 lg:w-1/2 w-full">

        {/* Title */}
        <div className="text-center lg:text-left">
          <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight
            text-slate-900 dark:text-slate-100 capitalize leading-snug">
            {title}
          </h3>
          <span className="mt-2 inline-block w-10 h-0.5 rounded-full bg-accent" />
        </div>

        {/* Skill icon grid */}
        <div className="flex flex-wrap justify-center lg:justify-start gap-3">
          {skills.map(({ name, icon }) => (
            <SkillIcon key={`${name}-${icon}`} src={icon} name={name} />
          ))}
        </div>

        {/* Bullet points */}
        <ul className="space-y-3">
          {points.map((point, i) => (
            <ListItem key={`point-${i}`}>{point}</ListItem>
          ))}
        </ul>
      </div>

      {/* ── Right: Lottie animation ───────────────────── */}
      <div className="lg:w-1/2 w-full flex items-center justify-center">
        <div className="
          relative w-full max-w-[380px] lg:max-w-none
          rounded-2xl overflow-hidden
          p-4
        ">
          {/* Subtle glow behind lottie */}
          <div
            aria-hidden
            className="
              pointer-events-none absolute inset-0
              bg-accent/3 dark:bg-accent/5
              blur-2xl rounded-full scale-75
            "
          />
          <DynamicShowLottie
            path={lottie}
            className="relative z-10 md:min-h-[400px] md:min-w-[400px]"
          />
        </div>
      </div>
    </motion.div>
  );
};

export default Skill;