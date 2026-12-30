import { ElementType, HTMLAttributes, ReactNode } from 'react';

interface Props extends HTMLAttributes<HTMLElement> {
  as?: ElementType;
  className?: string;
  children: ReactNode;
  id?: string;
}

const Wrapper = ({
  children,
  as: Tag = 'section',
  className = '',
  id = '',
  ...rest
}: Props) => {
  return (
    <Tag
      id={id || undefined}
      className={`py-16 sm:py-24 border-t border-line ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  );
};

export default Wrapper;
