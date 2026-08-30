import { AboutSectionType } from '@/lib/types/sections';

export const aboutSection: AboutSectionType = {
  title: 'About me',
  // Paragraphs need to be changed from `/containers/About.tsx`
  // Because it wasn't possible to insert anchor tags like this
  list: {
    title: 'Here are a few technologies I’ve been working with recently:',
    items: [
      'React',
      'Next.js',
      'Node.js',
      'Express.js',
      'PostgreSQL',
      'Tailwind CSS',
      'JavaScript (ES6+)',
      'TypeScript',
    ],
  },
  img: '/vinay.jpeg',
};
