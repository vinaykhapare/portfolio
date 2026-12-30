'use client';

import { experienceSection } from '@/lib/content/experience';

import { TabList, Wrapper } from '@/components';

const Experience = () => {
  const { title, experiences } = experienceSection;

  return (
    <Wrapper id="experience">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        {/* Margin Ledger Rail */}
        <div className="lg:col-span-3 space-y-2">
          <span className="ledger-index block">04</span>
          <h2 className="heading-section">{title}</h2>
          <p className="text-sm text-ink-muted">
            Production engineering, internships, and technical leadership
          </p>
        </div>

        {/* Main Content Column */}
        <div className="lg:col-span-9">
          <TabList experiences={experiences} />
        </div>
      </div>
    </Wrapper>
  );
};

export default Experience;
