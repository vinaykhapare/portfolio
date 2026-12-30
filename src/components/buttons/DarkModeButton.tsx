'use client';

import { useTheme } from '@/lib/hooks/use-theme';

import { Icon } from '@iconify/react';
import React from 'react';

interface Props extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  className?: string;
}

const DarkModeButton = ({ className = '', onClick, ...rest }: Props) => {
  const { isDarkMode, toggle } = useTheme();

  const clickHandler = (e: React.MouseEvent<HTMLButtonElement>) => {
    onClick?.(e);
    toggle();
  };

  return (
    <button
      type="button"
      aria-label={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
      onClick={clickHandler}
      className={`
        inline-flex items-center justify-center
        w-9 h-9 rounded-lg
        bg-surface border border-line
        text-ink-secondary hover:text-ink hover:border-line-strong
        active:scale-[0.98]
        transition-[color,border-color,transform] duration-150 ease-out cursor-pointer
        ${className}
      `}
      {...rest}
    >
      <Icon
        icon={isDarkMode ? 'lucide:sun' : 'lucide:moon'}
        width={16}
        height={16}
        aria-hidden="true"
      />
    </button>
  );
};

export default DarkModeButton;
