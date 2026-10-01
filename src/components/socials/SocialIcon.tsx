import { Icon } from '@iconify/react';

type Props = {
  icon: string;
  url?: string;
  size?: number;
  className?: string;
};

const SocialIcon = ({ icon, size = 18, className = '' }: Props) => {
  return (
    <Icon
      icon={icon}
      width={size}
      height={size}
      className={className}
      aria-hidden="true"
    />
  );
};

export default SocialIcon;