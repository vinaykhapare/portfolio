import { author } from '@/lib/content/portfolio';
import { Sidebar, SocialLink } from '@/components';

const Email = () => {
  return (
    <Sidebar side="right">
      <div className="group flex flex-col items-center gap-3">

        {/* Email link — vertical writing mode */}
        <SocialLink
          href={`mailto:${author.email}`}
          label={`Email ${author.name}`}
          className="
            [writing-mode:vertical-lr]
            font-mono text-[11px] tracking-[0.18em]
            text-slate-400 dark:text-slate-500
            hover:text-accent dark:hover:text-accent
            hover:-translate-y-1
            transition-all duration-200
            p-1
          "
        >
          {author.email}
        </SocialLink>

      </div>
    </Sidebar>
  );
};

export default Email;