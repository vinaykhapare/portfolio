type Props = {
  children: React.ReactNode;
  className?: string;
};

const ListItem = ({ children, className = '' }: Props) => {
  return (
    <li
      className={`flex items-start gap-3 text-sm sm:text-base leading-relaxed text-ink-secondary ${className}`}
    >
      <span
        aria-hidden="true"
        className="mt-2.5 shrink-0 w-1.5 h-1.5 bg-accent"
      />
      <span>{children}</span>
    </li>
  );
};

export default ListItem;
