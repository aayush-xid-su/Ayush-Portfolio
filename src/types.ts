export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
  type: string; // e.g. "SECURITY", "DATA", "NETWORK"
  iconName: string; // key of lucide icon
  liveUrl?: string;
  githubUrl?: string;
}

export interface SkillItem {
  name: string;
  level: 'Expert' | 'Advanced' | 'Intermediate' | 'Core' | 'Active';
}

export interface SkillCategory {
  category: string;
  iconName: string;
  items: SkillItem[];
}

export interface EducationItem {
  period: string;
  degree: string;
  institution: string;
  grade?: string;
  active?: boolean;
}

export interface InternshipItem {
  period: string;
  role: string;
  organization: string;
  description: string;
}

export interface JointResearch {
  title: string;
  authors: string;
  journal: string;
  date: string;
  description: string;
  url?: string;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  verificationUrl?: string;
  enrolmentCode?: string;
  userCode?: string;
  certificateUrl?: string;
}

export interface BlogPost {
  id: string;
  title: string;
  publishedDate: string;
  summary: string;
  content: string;
  readTime: string;
  category?: string;
  order?: number;
}
