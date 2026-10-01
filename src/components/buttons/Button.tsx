'use client';

import { motion, MotionProps } from 'framer-motion';
import Link from 'next/link';
import React from 'react';

interface DefaultProps {
  children: React.ReactNode;
  className?: string;
  size?: 'lg' | 'sm';
  center?: boolean;
}

interface LinkButtonProps extends DefaultProps {
  type: 'link';
  href: string;
  sameTab?: boolean;
}

interface ActionButtonProps extends DefaultProps {
  type?: 'button';
  onClick?: (event: React.MouseEvent) => void;
}

type Props = LinkButtonProps | ActionButtonProps;

const buildClasses = (
  size: 'sm' | 'lg',
  center: boolean,
  className = ''
) => {
  const base = `
    inline-flex items-center justify-center gap-2
    font-mono capitalize rounded-xl
    border border-accent/40 text-accent font-medium
    bg-accent/5 hover:bg-accent hover:text-white
    hover:border-accent hover:shadow-md hover:shadow-accent/20
    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent
    active:scale-[0.97]
    transition-all duration-200 cursor-pointer
    w-fit
  `;

  const sizing =
    size === 'lg'
      ? 'px-6 py-3 text-sm'
      : 'px-4 py-2 text-xs sm:text-sm';

  const alignment = center ? 'mx-auto block' : '';

  return `${base} ${sizing} ${alignment} ${className}`.trim();
};

const Button = (props: Props & MotionProps) => {
  const {
    className,
    children,
    type = 'button',
    size = 'sm',
    center = false,
  } = props;

  const classes = buildClasses(size, center, className);

  if (props.type === 'link') {
    const { href, sameTab } = props;
    return (
      <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
        <Link
          href={href}
          target={sameTab ? '_self' : '_blank'}
          rel="noopener noreferrer"
          className={classes}
        >
          {children}
        </Link>
      </motion.div>
    );
  }

  if (type === 'button') {
    return (
      <motion.button
        type="button"
        onClick={(props as ActionButtonProps).onClick}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className={classes}
      >
        {children}
      </motion.button>
    );
  }

  return null;
};

export default Button;