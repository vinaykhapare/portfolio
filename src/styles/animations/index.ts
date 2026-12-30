import { Variants } from 'framer-motion';

export const LEDGER_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const fadeIn = (delay = 0): Variants => ({
  hidden: {
    opacity: 0,
  },
  show: {
    opacity: 1,
    transition: {
      duration: 0.2,
      delay,
      ease: LEDGER_EASE,
    },
  },
});

export const panelTransition = {
  duration: 0.18,
  ease: LEDGER_EASE,
};
