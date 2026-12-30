import { FeaturedProjectsSectionType } from '@/lib/types/sections';

const featuredProjectsSection: FeaturedProjectsSectionType = {
  title: 'Selected Work',
  projects: [
    {
      id: 'meal-connect',
      name: 'Meal Connect',
      category: 'Donation & NGO portal',
      year: '2025',
      problem:
        'Food donors lacked a structured way to verify non-profit recipients and track pledged contributions from submission to fulfillment.',
      implementation:
        'Engineered NGO verification onboarding, donor submission forms, and MongoDB-backed status tracking endpoints using React, Node.js, and Express.',
      outcome:
        'Deployed dual-role portal linking verified NGOs and donors under a single tracking workflow.',
      url: 'https://mealconnectt.vercel.app',
      repo: 'https://github.com/vinaykhapare/meal-connect',
      tags: ['React', 'Node.js', 'Express.js', 'MongoDB'],
    },
    {
      id: 'markview',
      name: 'MarkView',
      category: 'Developer tool',
      year: '2025',
      problem:
        'Drafting technical documentation in Markdown often requires switching between editor tabs and external preview windows to verify formatting and code blocks.',
      implementation:
        'Built a split-pane editor in Next.js and TypeScript that parses Markdown AST into HTML with syntax highlighting as the user types.',
      outcome:
        'Deployed web editor supporting synchronized side-by-side editing and formatted document export.',
      url: 'https://markkview.vercel.app',
      repo: 'https://github.com/vinaykhapare/mark-view',
      tags: ['Next.js', 'TypeScript', 'React', 'Tailwind CSS'],
    },
    {
      id: 'eventify',
      name: 'Eventify',
      category: 'Full-stack web app',
      year: '2025',
      problem:
        'Campus and local event organizers needed separate access paths for publishing events, managing capacity, and handling attendee sign-ups without manual spreadsheets.',
      implementation:
        'Built a React frontend backed by Node.js, Express, and MongoDB REST APIs with JWT authentication and role-based route guards separating organizer and attendee actions.',
      outcome:
        'Shipped live deployment covering registration, role-scoped event creation, and attendee management.',
      url: 'https://eventifyyyy.vercel.app/',
      repo: 'https://github.com/vinaykhapare/eventify',
      tags: ['React', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'Tailwind CSS'],
    },
    {
      id: 'mynotura',
      name: 'MyNotura',
      category: 'Notes & storage app',
      year: '2024',
      problem:
        'Needed a minimal personal workspace to store technical snippets and tagged notes with persistent auth instead of scattered local text files.',
      implementation:
        'Built a React and TypeScript client backed by Supabase authentication, full-text filtering, and tag-based note categorization.',
      outcome:
        'Live personal notes workspace with authenticated persistence and instant tag search.',
      url: 'https://mynotura.vercel.app',
      repo: 'https://github.com/vinaykhapare/mynotura',
      tags: ['React', 'TypeScript', 'Supabase'],
    },
  ],
};

export default featuredProjectsSection;
