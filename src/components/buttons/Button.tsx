'use client';

import { removeKeys } from '@/lib/utils/helper';
import { motion, MotionProps } from 'framer-motion';
import Link from 'next/link';

// ─── Types ────────────────────────────────────────────────────────────────────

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

// Keys to strip before spreading onto motion elements
const BUTTON_PROP_KEYS: Array<keyof Props | keyof LinkButtonProps> = [
  'center',
  'children',
  'className',
  'size',
  'type',
  'href',
];

// ─── Style builder ────────────────────────────────────────────────────────────

const buildClasses = (
  size: 'sm' | 'lg',
  center: boolean,
  className = ''
) => {
  const base = `
    inline-flex items-center justify-center gap-2
    font-mono capitalize rounded-lg
    border-accent text-accent
    hover:bg-accent-light focus-visible:bg-accent-light
    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40
    active:scale-[0.97]
    transition-all duration-150 cursor-pointer
    w-fit
  `;

  const sizing =
    size === 'lg'
      ? 'px-6 py-3.5 text-sm border-2'
      : 'px-4 py-2 text-sm border-[1.5px]';

  const alignment = center ? 'mx-auto block' : '';

  return `${base} ${sizing} ${alignment} ${className}`.trim();
};

// ─── Component ────────────────────────────────────────────────────────────────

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
    const { sameTab, ...motionProps } = props;
    removeKeys<Props & LinkButtonProps>(motionProps, BUTTON_PROP_KEYS);

    return (
      <motion.span {...motionProps}>
        <Link
          href={props.href}
          target={sameTab ? '_self' : '_blank'}
          rel="noopener noreferrer"
          className={classes}
        >
          {children}
        </Link>
      </motion.span>
    );
  }

  if (type === 'button') {
    return (
      <motion.button
        type="button"
        onClick={(props as ActionButtonProps).onClick}
        whileTap={{ scale: 0.97 }}
        className={classes}
      >
        {children}
      </motion.button>
    );
  }

  return null;
};

export default Button;