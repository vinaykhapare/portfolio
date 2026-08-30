type Props = {
  children: React.ReactNode;
  className?: string;
  href: string;
  label?: string;
};

const SocialLink = ({ href, children, className = '', label }: Props) => {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className={`
        relative flex items-center justify-center
        w-9 h-9 rounded-lg
        text-slate-500 dark:text-slate-400
        hover:text-accent dark:hover:text-accent
        hover:bg-slate-100 dark:hover:bg-slate-800/60
        hover:-translate-y-1
        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50
        transition-all duration-200 ease-out
        ${className}
      `}
    >
      {children}
    </a>
  );
};

export default SocialLink;
