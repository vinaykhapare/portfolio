import { ExperienceSectionType } from '@/lib/types/sections';

export const experienceSection: ExperienceSectionType = {
  title: 'Experience',
  experiences: [
    {
      company: 'Tata Consultancy Services (TCS)',
      companyUrl: 'https://www.tcs.com/',
      role: 'System Engineer',
      started: 'Nov 2026',
      upto: 'Present',
      tasks: [
        'Developing and maintaining enterprise application modules as a System Engineer.',
        'Collaborating with engineering teammates on defect triage, testing, and release tasks.',
      ],
    },
    {
      company: 'Maximus Infoware',
      companyUrl: 'https://www.maximusinfoware.in/',
      role: 'Software Developer Intern',
      started: 'Dec 2025',
      upto: 'May 2026',
      tasks: [
        'Built backend services in .NET and frontend views in React for FinTech banking reconciliation workflows.',
        'Worked with the reconciliation team to validate transaction matching rules and exception handling across financial records.'
      ],
    },
    {
      company: 'CodeChef Campus Chapter – DKTE',
      companyUrl: 'https://www.codechef.com/',
      role: 'President',
      started: 'Oct 2024',
      upto: 'Jun 2025',
      tasks: [
        'Led the campus chapter and organized programming contests and technical workshops for undergraduate students.',
        'Taught sessions on data structures, algorithms, and contest problem-solving strategies.',
      ],
    },
  ],
};
