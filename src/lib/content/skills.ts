import { SkillsSectionType } from '@/lib/types/sections';

export const skillsSection: SkillsSectionType = {
  title: 'Skills & Technologies',
  skills: [
    {
      id: 'fullstack-engineering',
      title: 'Full-Stack Development',
      lottie: {
        light: '/lotties/frontend.json',
        dark: '/lotties/frontend-dark.json',
      },
      points: [
        'Developing scalable full-stack web applications with robust backend architectures and efficient database systems.',
        'Building responsive, accessible and user-focused web interfaces with strong emphasis on Core Web Vitals and UX.',
        'Designing secure RESTful APIs, JWT authentication mechanisms, database models, and cloud-ready microservices.',
      ],
      softwareSkills: [
        // ─── Frontend ──────────────────────────────────────
        {
          name: 'React',
          icon: 'logos:react',
          category: 'frontend',
          isCore: true,
          tag: 'Daily Driver',
          description: 'Component architecture & hooks',
        },
        {
          name: 'Next.js',
          icon: 'logos:nextjs-icon',
          category: 'frontend',
          isCore: true,
          tag: 'Daily Driver',
          description: 'App Router, SSR & Server Actions',
        },
        {
          name: 'TypeScript',
          icon: 'vscode-icons:file-type-typescript-official',
          category: 'frontend',
          isCore: true,
          tag: 'Daily Driver',
          description: 'Strict type safety & interface design',
        },

        {
          name: 'TailwindCSS',
          icon: 'logos:tailwindcss-icon',
          category: 'frontend',
          isCore: false,
          tag: 'Daily Driver',
          description: 'Design systems & responsive layouts',
        },
        {
          name: 'JavaScript',
          icon: 'vscode-icons:file-type-js-official',
          category: 'frontend',
          isCore: true,
          tag: 'Daily Driver',
          description: 'ES6+, async workflows & DOM APIs',
        },
        // ─── Backend ───────────────────────────────────────
        {
          name: 'Node.js',
          icon: 'logos:nodejs-icon',
          category: 'backend',
          isCore: true,
          tag: 'Daily Driver',
          description: 'Asynchronous event-driven runtimes',
        },
        {
          name: 'Express.js',
          icon: 'simple-icons:express',
          category: 'backend',
          isCore: true,
          tag: 'Daily Driver',
          description: 'REST routing, middleware & error handling',
        },
        {
          name: 'Spring Boot',
          icon: 'logos:spring-icon',
          category: 'backend',
          isCore: true,
          tag: 'Production',
          description: 'REST APIs, dependency injection & microservices',
        },
        {
          name: '.NET',
          icon: 'logos:dotnet',
          category: 'backend',
          isCore: false,
          tag: 'Production',
          description: 'Web API controllers & dependency injection',
        },
        {
          name: 'Python',
          icon: 'logos:python',
          category: 'backend',
          isCore: false,
          tag: 'Academic',
          description: 'Automation scripts & backend logic',
        },

        // ─── Databases ─────────────────────────────────────
        {
          name: 'PostgreSQL',
          icon: 'logos:postgresql',
          category: 'database',
          isCore: true,
          tag: 'Daily Driver',
          description: 'Relational schemas, queries & indexing',
        },
        {
          name: 'MongoDB',
          icon: 'logos:mongodb-icon',
          category: 'database',
          isCore: true,
          tag: 'Production',
          description: 'Document models & aggregation pipelines',
        },
        {
          name: 'MSSQL',
          icon: 'simple-icons:microsoftsqlserver',
          category: 'database',
          isCore: false,
          tag: 'Production',
          description: 'Enterprise relational database systems',
        },


        // ─── Languages ─────────────────────────────────────
        {
          name: 'C++',
          icon: 'logos:c-plusplus',
          category: 'languages',
          isCore: false,
          tag: 'Academic',
          description: 'Data structures & algorithm complexity',
        },
        {
          name: 'Java',
          icon: 'logos:java',
          category: 'languages',
          isCore: true,
          tag: 'Production',
          description: 'OOP architecture & backend logic',
        },

        // ─── Tools & Platforms ─────────────────────────────
        {
          name: 'Git',
          icon: 'logos:git-icon',
          category: 'tools',
          isCore: false,
          tag: 'Daily Driver',
          description: 'Branching strategies & version control',
        },

        {
          name: 'Postman',
          icon: 'logos:postman-icon',
          category: 'tools',
          isCore: false,
          tag: 'Daily Driver',
          description: 'API testing & environment mocking',
        },

      ],
    },
  ],
};
