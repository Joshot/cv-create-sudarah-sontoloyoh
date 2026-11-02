export type TemplateId =
  | 'classic'
  | 'modern'
  | 'minimalist'
  | 'executive'
  | 'creative'
  | 'academic';

export interface DynamicLink {
  id: string;
  name: string; // Platform or label name (e.g. LinkedIn, Portfolio, GitHub, Behance, etc.)
  url: string;
  enabled: boolean;
}

export interface ExperienceItem {
  id: string;
  company: string;
  position: string;
  location: string;
  startMonth: string;
  startYear: string;
  endMonth: string;
  endYear: string;
  isCurrent: boolean;
  responsibilities: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  major: string;
  location: string;
  startMonth: string;
  startYear: string;
  endMonth: string;
  endYear: string;
  isCurrent: boolean;
  gpa: string;
  description: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  link: string;
  role: string;
  startMonth: string;
  startYear: string;
  endMonth: string;
  endYear: string;
  isCurrent: boolean;
  description: string;
  technologies: string;
  highlights: string[];
}

export interface SkillCategory {
  id: string;
  name: string;
  items: string;
}

export interface CertificationItem {
  id: string;
  name: string;
  issuer: string;
  issueMonth: string;
  issueYear: string;
  credentialUrl: string;
}

export interface LanguageItem {
  id: string;
  name: string;
  proficiency: string;
}

export interface CustomSectionItem {
  id: string;
  title: string;
  subtitle: string;
  startMonth: string;
  startYear: string;
  endMonth: string;
  endYear: string;
  isCurrent: boolean;
  description: string;
  bullets: string[];
}

export interface CustomSection {
  id: string;
  title: string;
  enabled: boolean;
  items: CustomSectionItem[];
}

export interface SectionToggles {
  summary: boolean;
  experience: boolean;
  education: boolean;
  skills: boolean;
  projects: boolean;
  certifications: boolean;
  languages: boolean;
}

export interface PersonalInfo {
  fullName: string;
  jobTitle: string;
  email: string;
  phone: string;
  location: string;
  summary: string;
  links: DynamicLink[];
}

export interface CVDocument {
  id: string;
  title: string; // User's document name, e.g. "Senior Analyst 2026"
  createdAt: string;
  updatedAt: string;
  template: TemplateId;
  toggles: SectionToggles;
  personal: PersonalInfo;
  experience: ExperienceItem[];
  education: EducationItem[];
  skills: SkillCategory[];
  projects: ProjectItem[];
  certifications: CertificationItem[];
  languages: LanguageItem[];
  customSections: CustomSection[];
}
