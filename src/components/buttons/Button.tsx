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
    rounded-lg font-medium
    bg-accent text-accent-ink
    hover:opacity-90 active:scale-[0.98]
    transition-[opacity,transform] duration-150 ease-out cursor-pointer
    w-fit
  `;

  const sizing = size === 'lg' ? 'px-5 py-2.5 text-sm h-11' : 'px-4 py-2 text-sm h-9';
  const alignment = center ? 'mx-auto' : '';

  return `${base} ${sizing} ${alignment} ${className}`.trim();
};

const Button = (props: Props) => {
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
      <Link
        href={href}
        target={sameTab ? '_self' : '_blank'}
        rel={sameTab ? undefined : 'noopener noreferrer'}
        className={classes}
      >
        {children}
      </Link>
    );
  }

  if (type === 'button') {
    return (
      <button
        type="button"
        onClick={(props as ActionButtonProps).onClick}
        className={classes}
      >
        {children}
      </button>
    );
  }

  return null;
};

export default Button;
