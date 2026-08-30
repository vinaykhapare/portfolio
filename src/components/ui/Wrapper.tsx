import { motion, MotionProps } from 'framer-motion';
import { ElementType, HTMLAttributes, ReactNode } from 'react';

interface Props extends HTMLAttributes<HTMLElement> {
  as?: ElementType;
  className?: string;
  children: ReactNode;
  id?: string;
  animate?: boolean;
}

const Wrapper = ({
  children,
  as: Tag = 'section',
  className = '',
  id = '',
  animate = true,
  ...rest
}: Props & MotionProps) => {
  const baseClasses = `py-24 md:py-32 ${className}`;

  // Always use motion — conditionally apply animation props
  const MotionTag = motion(Tag as ElementType);

  return (
    <MotionTag
      id={id || undefined}
      className={baseClasses}
      {...(animate ? rest : {})}
    >
      {children}
    </MotionTag>
  );
};

export default Wrapper;