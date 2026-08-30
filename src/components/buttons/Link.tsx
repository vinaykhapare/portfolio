import React from "react";

interface Props extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  className?: string;
  children: React.ReactNode;
  withPadding?: boolean;
  onClick?: (event: React.MouseEvent<HTMLAnchorElement>) => void;
}

const Link = ({
  href,
  className = "",
  children,
  onClick,
  withPadding = false,
  ...rest
}: Props) => {
  const Underline = () => (
    <span
      aria-hidden
      className="
        absolute -bottom-0.5 left-0
        h-px w-0 bg-accent rounded-full
        group-hover:w-full group-focus-visible:w-full
        transition-[width] duration-300 ease-out
      "
    />
  );

  if (withPadding) {
    return (
      <a
        href={href}
        onClick={onClick}
        className={`group ${className}`}
        {...rest}
      >
        <span className="relative inline-block w-fit">
          {children}
          <Underline />
        </span>
      </a>
    );
  }

  return (
    <a
      href={href}
      onClick={onClick}
      className={`group relative inline-block ${className}`}
      {...rest}
    >
      {children}
      <Underline />
    </a>
  );
};

export default Link;