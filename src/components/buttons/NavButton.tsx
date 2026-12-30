'use client';

import { Icon } from '@iconify/react';

type Props = {
  onClick: (event: React.MouseEvent) => void;
  className?: string;
  navbarCollapsed: boolean;
};

const NavButton = ({ onClick, className = '', navbarCollapsed }: Props) => {
  return (
    <button
      type="button"
      aria-label={navbarCollapsed ? 'Close navigation menu' : 'Open navigation menu'}
      aria-expanded={navbarCollapsed}
      aria-controls="mobile-menu"
      onClick={onClick}
      className={`
        inline-flex items-center justify-center
        w-9 h-9 rounded-lg
        bg-surface border border-line
        text-ink-secondary hover:text-ink hover:border-line-strong
        active:scale-[0.98]
        transition-[color,border-color,transform] duration-150 ease-out cursor-pointer
        ${className}
      `}
    >
      <Icon
        icon={navbarCollapsed ? 'lucide:x' : 'lucide:menu'}
        width={18}
        height={18}
        aria-hidden="true"
      />
    </button>
  );
};

export default NavButton;
