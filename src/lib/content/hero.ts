import { HeroSectionType } from '@/lib/types/sections';
import { resumeFileName } from '@/lib/utils/config';

export const heroSection: HeroSectionType = {
  subtitle: 'Hi, my name is',
  title: 'Vinay Khapare.',
  tagline: 'Crafting reliable systems and seamless web experiences.',
  description:
    "I'm a Full-Stack Developer focused on creating reliable backend systems and clean, user-friendly web experiences.",
  specialText: 'Open to opportunities',
  cta: {
    title: 'View Resume',
    url: `/${resumeFileName}`,
    hideInDesktop: true,
  },
};