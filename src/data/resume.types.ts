export interface ImageAsset {
  src: string;
  alt: string;
}

export interface SocialLink {
  id:      string;
  label:   string;
  url:     string;
  iconId?: string;
}

export interface HeroData {
  fullName: string;
  role:     string;
  avatar:   ImageAsset;
  socials?: SocialLink[];
}

export interface AboutData {
  title:      string;
  paragraphs: string[];
}

export interface ContactsData {
  location:     string;
  availability: string;
  email:        string;
  socials:      SocialLink[];
}

export interface ExperienceItem {
  id:           string;
  role:         string;
  company:      string;
  companyUrl?:  string;
  period:       string;
  location?:    string;
  summary:      string;
  highlights:   string[];
  technologies: string[];
  image?:       ImageAsset;
}

export interface ProjectItem {
  id:           string;
  title:        string;
  subtitle:     string;
  description:  string;
  period:       string;
  status?:      'In Progress' | 'Completed' | 'Prototype';
  highlights:   string[];
  technologies: string[];
  coverImage?:  ImageAsset;
  gallery?:     ImageAsset[];
  links?: {
    live?:   string;
    github?: string;
    demo?:   string;
  };
}

export interface SkillGroup {
  id:       string;
  category: string;
  items:    string[];
}

export interface EducationItem {
  id:          string;
  institution: string;
  degree:      string;
  period:      string;
  details?:    string;
}

export interface ResumeData {
  hero:       HeroData;
  about:      AboutData;
  contacts:   ContactsData;
  experience: ExperienceItem[];
  projects:   ProjectItem[];
  skills:     SkillGroup[];
  education:  EducationItem[];
}