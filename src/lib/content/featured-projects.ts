import { FeaturedProjectsSectionType } from '@/lib/types/sections';

import EventManagement from '../../images/eventify.png';
import markView from '../../images/Mark-view.png';
import notesApp from '../../images/notes.jpg';
import charityChain from '../../images/tech-integrated-charity.png';

const featuredProjectsSection: FeaturedProjectsSectionType = {
  title: 'Featured Projects',
  projects: [
    {
      id: 'eventify',
      name: 'Eventify',
      description:
        'A comprehensive full-stack platform for creating, discovering, and registering for events with role-based access control.',
      tasks:
        'Developed Eventify with secure JWT authentication, role-based workflows for organizers and attendees, responsive UI components, and high-performance REST APIs.',
      url: 'https://eventifyyyy.vercel.app/',
      repo: 'https://github.com/vinaykhapare/eventify',
      img: EventManagement.src,
      tags: [
        'React',
        'Node.js',
        'Express.js',
        'MongoDB',
        'JWT Auth',
        'REST APIs',
        'TailwindCSS',
      ],
    },
    {
      id: 'markview',
      name: 'MarkView',
      description:
        'A high-performance real-time Markdown editor with instant live preview, syntax highlighting, and responsive document rendering.',
      tasks:
        'Built a split-screen workspace with Next.js, TypeScript, and TailwindCSS. Implemented live AST parsing for Markdown-to-HTML conversion with zero-latency synchronization.',
      url: 'https://markkview.vercel.app',
      repo: 'https://github.com/vinaykhapare/mark-view',
      img: markView.src,
      tags: ['Next.js', 'TypeScript', 'React', 'TailwindCSS', 'Markdown'],
    },
    {
      id: 'meal-connect',
      name: 'Meal Connect',
      description:
        'A transparent digital giving platform connecting verified NGOs with donors to streamline philanthropy and aid verification.',
      tasks:
        'Engineered NGO onboarding workflows, transparent donation tracking, and secure interaction portals for donors and non-profit organizations.',
      url: 'https://mealconnectt.vercel.app',
      repo: 'https://github.com/vinaykhapare/meal-connect',
      img: charityChain.src,
      tags: ['React', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs'],
    },
    {
      id: 'mynotura',
      name: 'MyNotura',
      description:
        'A sleek personal note-taking application for capturing, organizing, and managing notes with a modern dark-themed experience.',
      tasks:
        'Developed a React and Supabase-based note-taking app with authentication, search, tagging, and note organization features.',
      url: 'https://mynotura.vercel.app',
      repo: 'https://github.com/vinaykhapare/mynotura',
      img: notesApp.src,
      tags: [
        'React',
        'Supabase',
        'TypeScript',
        'Authentication',
      ],
    },
  ],
};

export default featuredProjectsSection;
