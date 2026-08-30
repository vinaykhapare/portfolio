import { SkillsSectionType } from '@/lib/types/sections';
import { getId } from '@/lib/utils/helper';

export const skillsSection: SkillsSectionType = {
  title: 'what i do',
  skills: [
    {
      id: getId(),
      title: 'full stack development',
      lottie: {
        light: '/lotties/frontend.json',
        dark: '/lotties/frontend-dark.json',
      },
      points: [
        'Developing scalable full-stack web applications with robust backend architectures and efficient database systems.',
        'Building responsive and user-focused web interfaces with strong emphasis on performance and usability.',
        'Designing RESTful APIs, implementing secure authentication, and integrating databases and intelligent data-driven features.',
      ],
      softwareSkills: [
        { name: 'HTML', icon: 'vscode-icons:file-type-html' },
        { name: 'CSS', icon: 'vscode-icons:file-type-css' },
        { name: 'JavaScript', icon: 'vscode-icons:file-type-js-official' },
        {
          name: 'TypeScript',
          icon: 'vscode-icons:file-type-typescript-official',
        },

        { name: 'React', icon: 'logos:react' },
        { name: 'Next.js', icon: 'logos:nextjs-icon' },
        { name: 'TailwindCSS', icon: 'logos:tailwindcss-icon' },

        { name: 'Node.js', icon: 'logos:nodejs-icon' },
        { name: 'Express.js', icon: 'simple-icons:express' },

        { name: 'MongoDB', icon: 'logos:mongodb-icon' },
        { name: 'PostgreSQL', icon: 'logos:postgresql' },
        { name: 'MSSQL', icon: 'simple-icons:microsoftsqlserver' },
        { name: 'Prisma', icon: 'logos:prisma' },

        { name: 'Java', icon: 'logos:java' },
        { name: 'C++', icon: 'logos:c-plusplus' },
        { name: 'C#', icon: 'logos:c-sharp' },
        { name: '.NET', icon: 'logos:dotnet' },
        { name: 'Python', icon: 'logos:python' },

        { name: 'REST API', icon: 'carbon:api' },
        { name: 'JWT', icon: 'logos:jwt-icon' },

        { name: 'Git', icon: 'logos:git-icon' },
        { name: 'GitHub', icon: 'logos:github-icon' },

        { name: 'VS Code', icon: 'logos:visual-studio-code' },
        { name: 'Postman', icon: 'logos:postman-icon' },
      ],
    },
  ],
};
