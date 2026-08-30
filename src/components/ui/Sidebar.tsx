'use client';

import { fadeIn } from '@/styles/animations';
import { motion, useScroll, useTransform } from 'framer-motion';
import React from 'react';

type Props = {
  children?: React.ReactNode;
  className?: string;
  side?: 'left' | 'right';
};

const Sidebar = ({ children, className = '', side = 'left' }: Props) => {
  const { scrollYProgress } = useScroll();

  // Fade out sidebar when near bottom of page (last 10%)
  const opacity = useTransform(scrollYProgress, [0, 0.85, 1], [1, 1, 0]);

  return (
    <motion.aside
      variants={fadeIn(2.75)}
      initial="hidden"
      animate="show"
      style={{ opacity }}
      aria-hidden="true"
      className={`
        fixed bottom-0 z-10
        hidden md:flex flex-col items-center
        ${side === 'left' ? 'left-6 xl:left-12' : 'right-6 xl:right-12'}
        ${className}
      `}
    >
      {/* Icons / content */}
      <div className="flex flex-col items-center gap-2">
        {children}
      </div>

      {/* Gradient tail */}
      <motion.div
        className="mt-3 w-px h-24 rounded-full
          bg-gradient-to-b from-slate-400/50 to-transparent
          dark:from-slate-500/40"
      />
    </motion.aside>
  );
};

export default Sidebar;