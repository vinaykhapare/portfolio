import { author } from '@/lib/content/portfolio';
import { ContactSectionType } from '@/lib/types/sections';

export const contactSection: ContactSectionType = {
  title: 'Contact',
  subtitle: 'Direct correspondence',
  paragraphs: [
    'Open to discussions around backend systems, full-stack product engineering, and remote engineering roles.',
    'Send an email directly or copy the address below.',
  ],
  link: `mailto:${author.email}`,
};
