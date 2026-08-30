type Props = {
  children: React.ReactNode;
  className?: string;
};

const ListItem = ({ children, className = '' }: Props) => {
  return (
    <li
      className={`
        group flex items-start gap-3
        text-sm md:text-base leading-relaxed
        text-slate-600 dark:text-slate-400
        ${className}
      `}
    >
      {/* Accent marker */}
      <span
        aria-hidden
        className="
          mt-[5px] shrink-0
          w-1 h-1 rounded-full bg-accent
          ring-2 ring-accent/20
          group-hover:ring-accent/40
          transition-shadow duration-200
        "
      />
      <span>{children}</span>
    </li>
  );
};

export default ListItem;