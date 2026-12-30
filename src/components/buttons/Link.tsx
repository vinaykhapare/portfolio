import React from 'react';

interface Props extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  className?: string;
  children: React.ReactNode;
  onClick?: (event: React.MouseEvent<HTMLAnchorElement>) => void;
}

const Link = ({
  href,
  className = '',
  children,
  onClick,
  ...rest
}: Props) => {
  return (
    <a
      href={href}
      onClick={onClick}
      className={`inline-block transition-colors duration-150 ease-out ${className}`}
      {...rest}
    >
      {children}
    </a>
  );
};

export default Link;
