import { FeaturedProjectsSectionType } from '@/lib/types/sections';
import { getId } from '@/lib/utils/helper';
import EventManagement from '../../images/eventify.png'
import markView from '../../images/Mark-view.png'
import charityChain from '../../images/tech-integrated-charity.png'

const featuredProjectsSection: FeaturedProjectsSectionType = {
  title: "projects i've worked on",
  projects: [
{
  id: getId(),
  name: 'Eventify',
  description:
    'A MERN-based platform for creating, managing, and registering for college events.',
  tasks:
    'Developed Eventify, a full-stack event management platform where students can create, manage, and register for events. Implemented secure JWT authentication, role-based access control for organizers and participants, and built RESTful APIs for efficient event and user management.',
  url: 'https://eventify-eight-swart.vercel.app/',
  repo: 'https://github.com/vinaykhapare/eventify',
  img: EventManagement.src,
  tags: [
    'MongoDB',
    'Express.js',
    'React',
    'Node.js',
    'JWT Authentication',
    'REST APIs',
  ],
},

    {
      id: getId(),
      name: 'Tech Integrated Charity Chain',
      description:
        'A platform that connects NGOs and users to streamline donations and social support.',
      tasks:
        'Developed a web platform that bridges NGOs with individuals willing to contribute through donations or support services. Implemented authentication, NGO onboarding, and transparent interaction between organizations and donors to simplify charitable contributions.',
      url: 'https://charity-chain.vercel.app', // replace later
      repo: 'https://github.com/vinaykhapare/charity-chain', // replace later
      img: charityChain.src,
      tags: [
        'React',
        'Node.js',
        'Express.js',
        'MongoDB',
        'REST APIs',
      ],
    },

    {
      id: getId(),
      name: 'Personal Note Taking App',
      description:
        'A web application that allows users to create, organize, and manage personal notes efficiently.',
      tasks:
        'Developed a responsive note-taking platform enabling users to create, edit, delete, and organize notes. Focused on a clean interface and smooth user experience for productivity and quick information management.',
      url: 'https://notes-app.vercel.app', // replace later
      repo: 'https://github.com/vinaykhapare/notes-app', // replace later
      img: '/images/projects/notes.webp',
      tags: [
        'React',
        'JavaScript',
        'REST APIs',
      ],
    },

    {
      id: getId(),
      name: 'MarkView',
      description:
        'MarkView is a real-time Markdown editor and preview tool that enables users to write Markdown and instantly see the formatted output.',
      tasks:
        'Developed a responsive Markdown preview application using Next.js, React, and TypeScript. Implemented a split-screen editor and live preview system that dynamically converts Markdown into styled HTML, improving writing efficiency and readability. Designed a clean UI using TailwindCSS for a smooth and modern user experience.',
      url: 'https://markview.vercel.app', // replace later
      repo: 'https://github.com/vinaykhapare/markview', // replace later
      img: markView.src,
      tags: [
        'Next.js',
        'React',
        'TypeScript',
        'TailwindCSS',
        'Markdown',
      ],
    },
  ],
};

export default featuredProjectsSection;