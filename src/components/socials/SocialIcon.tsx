import { SocialLinkType } from '@/lib/types';
import SocialLink from './SocialLink';
import { Icon } from '@iconify/react';

const SocialIcon = ({ icon, url }: SocialLinkType) => {
  // Derive a clean label from the icon string e.g. "mdi:github" → "GitHub"
  const label = icon
    .split(':')
    .pop()
    ?.replace(/[-_]/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase()) ?? 'Social link';

  return (
    <li className="list-none">
      <SocialLink href={url} label={`Visit ${label} profile`}>
        <Icon icon={icon} width={20} height={20} />
      </SocialLink>
    </li>
  );
};

export default SocialIcon;