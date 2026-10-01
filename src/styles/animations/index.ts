import { Direction } from '@/lib/types';

import { Variants } from 'framer-motion';

/**
 * Fade-in animation variant
 */
export const fadeIn = (delay = 0): Variants => ({
  hidden: {
    opacity: 0,
  },
  show: {
    opacity: 1,
    transition: {
      duration: 0.5,
      delay,
      ease: [0.16, 1, 0.3, 1],
    },
  },
});

/**
 * Slide-in from direction
 */
export const slideIn = ({
  delay = 0,
  direction = 'up',
  offset = 12,
}: {
  delay?: number;
  direction?: Direction;
  offset?: number;
}): Variants => {
  return {
    hidden: {
      y: direction === 'down' ? -offset : direction === 'up' ? offset : 0,
      x: direction === 'left' ? -offset : direction === 'right' ? offset : 0,
      opacity: 0,
    },
    show: {
      y: 0,
      x: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 350,
        damping: 24,
        delay,
      },
    },
  };
};

/**
 * Slide-up animation variant
 */
export const slideUp = ({
  delay = 0,
  duration = 0.5,
  offset = 20,
}: {
  delay?: number;
  duration?: number;
  offset?: number;
} = {}): Variants => ({
  hidden: {
    y: offset,
    opacity: 0,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration,
      delay,
      ease: [0.16, 1, 0.3, 1],
    },
  },
});

/**
 * Smooth section animation without artificial lag
 */
export const sectionVariants = slideUp({
  delay: 0.05,
  duration: 0.6,
  offset: 24,
});

export const getSectionAnimation = {
  variants: sectionVariants,
  initial: 'hidden',
  whileInView: 'show',
  viewport: { once: true, amount: 0.1 },
};

/**
 * Project card reveal variants
 */
export const projectVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 28,
  },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring',
      stiffness: 240,
      damping: 22,
      delay: 0.08 * i,
    },
  }),
};
