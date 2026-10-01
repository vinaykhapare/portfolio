import { footerSection } from '@/lib/content/footer';

import SocialLinks from '../Social/SocialLinks';

const Footer = () => {
  return (
    <footer className="relative mt-10 pb-8 pt-6">
      {/* Top rule */}
      <div className="flex items-center gap-4 max-w-lg mx-auto mb-6 px-6">
        <span className="flex-1 h-px bg-slate-200 dark:bg-slate-800" />
        <span className="w-1.5 h-1.5 rounded-full bg-accent/40" />
        <span className="flex-1 h-px bg-slate-200 dark:bg-slate-800" />
      </div>

      {/* Social links for screens below 2xl where sidebars are hidden */}
      <div className="flex justify-center mb-5 2xl:hidden">
        <SocialLinks className="flex items-center gap-2" />
      </div>

      {/* Credit line */}
      <div className="flex flex-col items-center gap-1.5">
        <a
          href={footerSection.link}
          target="_blank"
          rel="noopener noreferrer"
          className="
            font-mono text-[11px] tracking-widest uppercase
            text-slate-500 hover:text-accent dark:text-slate-400 dark:hover:text-accent
            transition-colors duration-200
          "
        >
          {footerSection.title}
        </a>

        {/* Back to top */}
        <a
          href="#hero"
          aria-label="Back to top"
          className="
            mt-2 flex flex-col items-center gap-1
            font-mono text-[10px] tracking-widest uppercase
            text-slate-500 hover:text-accent dark:text-slate-400 dark:hover:text-accent
            transition-colors duration-200 group
          "
        >
          <span
            className="
            inline-block -rotate-90 text-base leading-none
            group-hover:-translate-y-0.5 transition-transform duration-200
          "
          >
            ›
          </span>
          Back to top
        </a>
      </div>
    </footer>
  );
};

export default Footer;