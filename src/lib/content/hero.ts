import { HeroSectionType } from '@/lib/types/sections';
import { resumeFileName } from '@/lib/utils/config';

export const heroSection: HeroSectionType = {
  subtitle: 'Full-stack engineer · Maharashtra, India',
  title: 'Vinay Khapare',
  tagline: 'Full-Stack Development, REST API Design, and System Integration',
  description:
    'Full-stack developer building web applications, REST APIs, and relational database systems across React, Next.js, TypeScript, Node.js, .NET, and PostgreSQL.',
  specialText: 'Full-Stack Software Engineer',
  cta: {
    title: 'Resume',
    url: `/${resumeFileName}`,
    hideInDesktop: true,
  },
};
