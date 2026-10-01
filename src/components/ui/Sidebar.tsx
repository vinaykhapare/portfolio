'use client';

import { fadeIn } from '@/styles/animations';

import { motion, useScroll, useTransform } from 'framer-motion';
import React from 'react';

type Props = {
  children?: React.ReactNode;
  className?: string;
  side?: 'left' | 'right';
  'aria-label'?: string;
};

const Sidebar = ({
  children,
  className = '',
  side = 'left',
  'aria-label': ariaLabel,
}: Props) => {
  const { scrollYProgress } = useScroll();

  // Fade out sidebar when near bottom of page (last 12%)
  const opacity = useTransform(scrollYProgress, [0, 0.88, 1], [1, 1, 0]);

  return (
    <motion.div
      role="region"
      aria-label={ariaLabel || `${side} sidebar`}
      variants={fadeIn(2.5)}
      initial="hidden"
      animate="show"
      style={{ opacity }}
      className={`
        fixed bottom-0 z-20
        hidden 2xl:flex flex-col items-center
        ${side === 'left' ? 'left-8 2xl:left-12' : 'right-8 2xl:right-12'}
        ${className}
      `}
    >
      {/* Icons / content */}
      <div className="flex flex-col items-center gap-2">
        {children}
      </div>

      {/* Gradient tail */}
      <motion.div
        aria-hidden="true"
        className="mt-3 w-px h-24 rounded-full
          bg-gradient-to-b from-slate-400/50 to-transparent
          dark:from-slate-500/40"
      />
    </motion.div>
  );
};

export default Sidebar;