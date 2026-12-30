export type NavLinkType = {
  name: string;
  url: string;
};

export type SocialLinkType = {
  icon: string;
  url: string;
};

export type CTAType = {
  title: string;
  url: string;
  sameTab?: boolean;
};

export type ExperienceType = {
  role: string;
  company: string;
  companyUrl: string;
  started: Date | string;
  upto: Date | 'present' | string;
  tasks: string[];
};

export type ProjectType = {
  id: string;
  name: string;
  url: string;
  year: number;
  img: string;
  tags: string[];
  repo: string;
};

export interface FeaturedProjectType
  extends Omit<ProjectType, 'year' | 'repo' | 'img'> {
  category: string;
  year: string;
  problem: string;
  implementation: string;
  outcome: string;
  repo?: string;
}

export type StringKeyValueType = {
  [link: string]: string;
};

export type Direction = 'up' | 'right' | 'down' | 'left';

export type SkillCategory =
  | 'frontend'
  | 'backend'
  | 'database'
  | 'languages'
  | 'tools';

export type SoftwareSkillType = {
  name: string;
  category: SkillCategory;
  description: string;
};

export type BreakpointType = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
