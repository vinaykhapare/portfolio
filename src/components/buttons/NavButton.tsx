'use client';

type Props = {
  onClick: (event: React.MouseEvent) => void;
  className?: string;
  navbarCollapsed: boolean;
};

const NavButton = ({ onClick, className = '', navbarCollapsed }: Props) => {
  return (
    <button
      aria-label={navbarCollapsed ? 'Close navigation menu' : 'Open navigation menu'}
      aria-expanded={navbarCollapsed}
      aria-controls="mobile-menu"
      onClick={onClick}
      className={`
        relative flex items-center justify-center
        w-9 h-9 rounded-md
        text-slate-600 dark:text-slate-300
        hover:bg-slate-100 dark:hover:bg-slate-800/60
        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50
        transition-colors duration-200 cursor-pointer
        ${className}
      `}
    >
      {/* Bar group */}
      <div
        className={`
          relative flex flex-col items-end gap-[5px]
          w-5 h-[14px]
          transition-all duration-300
          ${navbarCollapsed ? 'gap-0' : ''}
        `}
      >
        {/* Top bar */}
        <span
          className={`
            block h-[1.5px] bg-current rounded-full
            origin-center transition-all duration-300
            ${navbarCollapsed
              ? 'w-5 absolute top-1/2 -translate-y-1/2 rotate-45'
              : 'w-5'}
          `}
        />

        {/* Middle bar */}
        <span
          className={`
            block h-[1.5px] bg-current rounded-full
            transition-all duration-200
            ${navbarCollapsed
              ? 'w-0 opacity-0'
              : 'w-4 opacity-100 group-hover:w-5'}
          `}
        />

        {/* Bottom bar */}
        <span
          className={`
            block h-[1.5px] bg-current rounded-full
            origin-center transition-all duration-300
            ${navbarCollapsed
              ? 'w-5 absolute top-1/2 -translate-y-1/2 -rotate-45'
              : 'w-3'}
          `}
        />
      </div>
    </button>
  );
};

export default NavButton;