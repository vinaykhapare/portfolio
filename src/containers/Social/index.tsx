import { Sidebar } from '@/components';

import SocialLinks from './SocialLinks';

const Social = () => {
  return (
    <Sidebar side="left" aria-label="Social links sidebar">
      <SocialLinks
        className="flex-col gap-1"
        iconSize={18}
      />
    </Sidebar>
  );
};

export default Social;