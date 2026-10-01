'use client';

import { useTheme } from '@/lib/hooks/use-theme';

import { Icon } from '@iconify/react';
import { AnimatePresence, motion, MotionProps } from 'framer-motion';
import React from 'react';

interface Props extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  className?: string;
}

const DarkModeButton = ({ className = '', onClick, ...rest }: Props & MotionProps) => {
  const { isDarkMode, toggle } = useTheme();

  const clickHandler = (e: React.MouseEvent<HTMLButtonElement>) => {
    onClick?.(e);
    toggle();
  };

  return (
    <motion.button
      type="button"
      aria-label={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
      whileTap={{ scale: 0.88 }}
      whileHover={{ scale: 1.08 }}
      transition={{ type: 'spring', stiffness: 400, damping: 17 }}
      onClick={clickHandler}
      className={`
        relative flex items-center justify-center
        w-9 h-9 rounded-xl
        text-slate-700 dark:text-slate-300
        hover:text-accent dark:hover:text-accent
        hover:bg-slate-100 dark:hover:bg-white/[0.08]
        border border-slate-200/80 dark:border-white/[0.08]
        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent
        transition-colors duration-200 cursor-pointer
        ${className}
      `}
      {...rest}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={isDarkMode ? 'sun' : 'moon'}
          initial={{ opacity: 0, rotate: -60, scale: 0.5 }}
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          exit={{ opacity: 0, rotate: 60, scale: 0.5 }}
          transition={{ duration: 0.18, ease: 'easeOut' }}
          className="flex items-center justify-center"
        >
          <Icon
            icon={isDarkMode ? 'solar:sun-2-bold-duotone' : 'solar:moon-stars-bold-duotone'}
            width="20"
            height="20"
            className="text-accent"
          />
        </motion.span>
      </AnimatePresence>
    </motion.button>
  );
};

export default DarkModeButton;