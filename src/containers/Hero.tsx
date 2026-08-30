'use client';

import { heroSection } from '@/lib/content/hero';
import useWindowWidth from '@/lib/hooks/use-window-width';
import { getBreakpointsWidth } from '@/lib/utils/helper';
import { Wrapper } from '@/components';
import { slideUp } from '@/styles/animations';
import { motion } from 'framer-motion';

const Hero = () => {
  const { cta, subtitle, title, tagline, description, specialText } =
    heroSection;

  const windowWidth = useWindowWidth();
  const md = getBreakpointsWidth('md');
  const DEFAULT_ANIMATION_DELAY = windowWidth <= md ? 0.9 : 1.7;

  const getAnimationDelay = (i: number, increment = 0.15) =>
    DEFAULT_ANIMATION_DELAY + increment * i;

  const mp = (i: number) => ({
    variants: slideUp({ delay: getAnimationDelay(i) }),
    initial: 'hidden' as const,
    animate: 'show' as const,
  });

  return (
    <Wrapper
      id="hero"
      className="
        relative flex flex-col justify-center
        min-h-screen gap-6
        mt-12 xs:mt-0
        overflow-hidden
        px-6 sm:px-10 lg:px-16
      "
    >
      {/* Ambient glows */}
      <div
        aria-hidden
        className="
        pointer-events-none absolute -top-40 -left-40
        w-[520px] h-[520px] rounded-full
        bg-accent/[0.08] blur-[130px]
      "
      />
      <div
        aria-hidden
        className="
        pointer-events-none absolute bottom-0 right-0
        w-[360px] h-[360px] rounded-full
        bg-accent/[0.04] blur-[110px]
      "
      />

      {/* Subtle grid texture */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.018] dark:opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(var(--color-accent) 1px, transparent 1px), linear-gradient(90deg, var(--color-accent) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
        }}
      />

      {/* Subtitle */}
      <motion.div {...mp(0)} className="flex items-center gap-3">
        <span className="h-px w-10 bg-accent/50 rounded-full" />
        <p className="font-mono text-[10px] sm:text-xs tracking-[0.2em] uppercase text-accent">
          {subtitle}
        </p>
      </motion.div>

      {/* Heading */}
      <div className="max-w-4xl space-y-1">
        <motion.h1
          {...mp(1)}
          className="
            text-[clamp(2.4rem,7vw,5.5rem)]
            font-extrabold tracking-tight leading-[1.05]
            text-slate-900 dark:text-slate-100 capitalize
          "
        >
          {title}
        </motion.h1>

        <motion.h1
          {...mp(2)}
          className="
            text-[clamp(2.4rem,7vw,5.5rem)]
            font-extrabold tracking-tight leading-[1.1]
            text-accent
          "
        >
          {tagline}
        </motion.h1>
      </div>

      {/* Description */}
      <motion.p
        {...mp(3)}
        className="
          max-w-lg
          text-[clamp(0.95rem,1.8vw,1.05rem)] leading-[1.9]
          text-slate-500 dark:text-slate-400
        "
      >
        {description}
      </motion.p>

      {/* Special text */}
      <motion.div {...mp(4)} className="flex items-center gap-3">
        <span className="w-px h-8 bg-accent/40 rounded-full" />
        <p
          className="font-mono text-[10px] sm:text-xs tracking-[0.15em]
          text-accent/75"
        >
          {specialText}
        </p>
      </motion.div>

      {/* CTA */}
      {cta && (
        <motion.div {...mp(5)} className="mt-2 sm:mt-4">
          <a
            href={cta.url ?? '#'}
            target={cta.sameTab ? '_self' : '_blank'}
            rel="noopener noreferrer"
            className={`
              group inline-flex items-center gap-2.5
              px-7 py-3.5 rounded-xl
              font-mono text-sm tracking-wide font-semibold
              bg-accent text-white
              shadow-lg shadow-accent/20
              hover:shadow-xl hover:shadow-accent/35
              hover:bg-accent/90 active:scale-[0.97]
              transition-all duration-200 ease-out
              ${cta.hideInDesktop ? 'md:hidden' : ''}
            `}
          >
            {cta.title}
            <span
              className="text-base leading-none
              transition-transform duration-200
              group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            >
              ↗
            </span>
          </a>
        </motion.div>
      )}

      {/* Scroll hint */}
      <motion.div
        {...mp(7)}
        className="absolute bottom-10 left-1/2 -translate-x-1/2
          hidden md:flex flex-col items-center gap-2"
        aria-hidden
      >
        <span
          className="font-mono text-[9px] tracking-[0.22em] uppercase
          text-slate-300 dark:text-slate-700"
        >
          scroll
        </span>
        <motion.span
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          className="w-px h-8 bg-gradient-to-b from-accent/40 to-transparent rounded-full"
        />
      </motion.div>

      {/* Corner index */}
      <motion.span
        {...mp(6)}
        aria-hidden
        className="absolute bottom-8 right-8
          font-mono text-[9px] tracking-[0.22em] uppercase
          text-slate-200 dark:text-slate-800
          hidden md:block"
      >
        01 / Hero
      </motion.span>
    </Wrapper>
  );
};

export default Hero;