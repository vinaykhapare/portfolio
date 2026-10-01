import { ExperienceSectionType } from '@/lib/types/sections';

export const experienceSection: ExperienceSectionType = {
  title: "Where I've worked",
  experiences: [
    {
      company: 'Maximus Infoware',
      companyUrl: 'https://www.maximusinfoware.in/',
      role: 'Software Developer Intern',
      started: 'dec 2025',
      upto: 'May 2026',
      tasks: [
        'Working in the FinTech domain on banking reconciliation systems used for financial transaction processing.',
        'Developing backend services using .NET and building frontend interfaces with React.',
        'Collaborating with the reconciliation team to ensure accurate matching and validation of banking transactions.',
        'Debugging issues, implementing new features, and improving system performance in production environments.',
      ],
    },
    {
      company: 'CodeChef Campus Chapter – DKTE',
      companyUrl: 'https://www.codechef.com/',
      role: 'President',
      started: 'oct 2024',
      upto: 'jun 2025',
      tasks: [
        'Led the CodeChef Campus Chapter and organized coding events, workshops, and competitive programming sessions.',
        'Conducted technical sessions on Data Structures, Algorithms, and problem-solving strategies.',
        'Mentored juniors in competitive programming and guided them in coding contests.',
        'Managed event planning, team coordination, and community engagement to promote coding culture on campus.',
      ],
    },
  ],
};