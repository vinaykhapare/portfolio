'use client';

import { useTheme } from '@/lib/hooks/use-theme';
import { Icon } from '@iconify/react';
import { motion, MotionProps } from 'framer-motion';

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
      aria-label={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
      whileTap={{ scale: 0.88, rotate: isDarkMode ? -30 : 30 }}
      whileHover={{ scale: 1.1 }}
      transition={{ type: 'spring', stiffness: 400, damping: 17 }}
      onClick={clickHandler}
      className={`
        relative flex items-center justify-center
        w-9 h-9 rounded-lg
        text-slate-500 dark:text-slate-400
        hover:text-accent dark:hover:text-accent
        hover:bg-slate-100 dark:hover:bg-slate-800/70
        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50
        transition-colors duration-200 cursor-pointer
        ${className}
      `}
      {...rest}
    >
      <motion.span
        key={isDarkMode ? 'sun' : 'moon'}
        initial={{ opacity: 0, rotate: -60, scale: 0.5 }}
        animate={{ opacity: 1, rotate: 0, scale: 1 }}
        exit={{ opacity: 0, rotate: 60, scale: 0.5 }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
      >
        <Icon
          icon={isDarkMode ? 'carbon:sun' : 'ph:moon'}
          width="20"
          height="20"
        />
      </motion.span>
    </motion.button>
  );
};

export default DarkModeButton;