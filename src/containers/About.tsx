import { aboutSection } from '@/lib/content/about';
import { author } from '@/lib/content/portfolio';

import { AuthorImage, Wrapper } from '@/components';

const backgroundMeta = [
  {
    label: 'Education',
    value: 'B.Tech in Computer Engineering, DKTE Society’s TEI',
  },
  {
    label: 'Current assignment',
    value: 'System Engineer at Tata Consultancy Services',
  },
];

const About = () => {
  const { title, img } = aboutSection;

  return (
    <Wrapper id="about">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        {/* Margin Ledger Rail */}
        <div className="lg:col-span-3 space-y-2">
          <span className="ledger-index block">02</span>
          <h2 className="heading-section">{title}</h2>
          <p className="text-sm text-ink-muted leading-relaxed">
            Engineering focus and prior experience
          </p>
        </div>

        {/* Main Content Column */}
        <div className="lg:col-span-9 space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="md:col-span-8 space-y-4 text-base leading-relaxed text-ink-secondary max-w-[60ch]">
              <p>
                I build full-stack web applications and backend services, with
                production and internship work spanning React, Next.js, Node.js,
                .NET, and relational data modeling in PostgreSQL and MSSQL.
              </p>

              <p>
                At{' '}
                <a
                  href="https://www.tcs.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ink font-medium underline decoration-line-strong underline-offset-4 hover:text-accent hover:decoration-accent transition-colors duration-150"
                >
                  Tata Consultancy Services (TCS)
                </a>
                , I work as a System Engineer on enterprise software delivery.
                Previously, I interned at{' '}
                <a
                  href="https://www.maximusinfoware.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ink font-medium underline decoration-line-strong underline-offset-4 hover:text-accent hover:decoration-accent transition-colors duration-150"
                >
                  Maximus Infoware
                </a>{' '}
                building .NET and React modules for FinTech banking
                reconciliation systems.
              </p>

              <p>
                During university, I served as President of the{' '}
                <span className="text-ink font-medium">
                  CodeChef Campus Chapter
                </span>
                , running technical workshops on data structures, algorithms, and
                full-stack application architecture.
              </p>
            </div>

            <div className="md:col-span-4 flex md:justify-end">
              <AuthorImage src={img} alt={author.name} />
            </div>
          </div>

          {/* Hairline-Ruled Background Record */}
          <dl className="grid grid-cols-1 sm:grid-cols-2 border-t border-b border-line divide-y sm:divide-y-0 sm:divide-x divide-line">
            {backgroundMeta.map(({ label, value }) => (
              <div key={label} className="py-4 sm:px-5 first:sm:pl-0 last:sm:pr-0 space-y-1">
                <dt className="font-mono text-xs text-ink-muted">{label}</dt>
                <dd className="text-sm font-medium text-ink leading-snug">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Wrapper>
  );
};

export default About;
