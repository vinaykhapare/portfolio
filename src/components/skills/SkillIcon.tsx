import { Icon } from '@iconify/react';

type Props = {
  src: string;
  name: string;
};

const SkillIcon = ({ src, name }: Props) => {
  return (
    <div
      className="
        relative grid place-items-center
        h-14 w-14 sm:h-16 sm:w-16
        rounded-2xl
        bg-white dark:bg-slate-800/80
        border border-slate-100 dark:border-slate-700/50
        shadow-sm dark:shadow-slate-900/40
        hover:border-accent/40 hover:shadow-md hover:shadow-accent/10
        hover:-translate-y-1
        transition-all duration-200 ease-out
        cursor-default group
      "
      title={name}
    >
      {/* Icon */}
      <Icon icon={src} width="28" height="28" />

      {/* Tooltip */}
      <div
        role="tooltip"
        className="
          pointer-events-none
          absolute -top-9 left-1/2 -translate-x-1/2
          px-2.5 py-1 rounded-md
          font-mono text-[11px] tracking-wide capitalize whitespace-nowrap
          bg-slate-900 dark:bg-slate-700 text-white dark:text-slate-100
          opacity-0 scale-95 group-hover:opacity-100 group-hover:scale-100
          transition-all duration-150 ease-out
          z-10
        "
      >
        {name}
        {/* Arrow */}
        <span
          aria-hidden
          className="
            absolute top-full left-1/2 -translate-x-1/2
            border-4 border-transparent
            border-t-slate-900 dark:border-t-slate-700
          "
        />
      </div>
    </div>
  );
};

export default SkillIcon;