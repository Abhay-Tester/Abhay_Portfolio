export interface Project {
  id: string;
  title: string;
  category: "automation" | "api" | "manual";
  description: string;
  technologies: string[];
  githubUrl: string;
  liveDemoUrl?: string;
  challenges: string;
  solution: string;
  learnings: string;
  stats?: { label: string; value: string }[];
}

export interface Skill {
  name: string;
  level: number; // 0 to 100 for visual dials
  tag: string;
}

export interface SkillCategory {
  title: string;
  description: string;
  skills: Skill[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  responsibilities: string[];
  achievements: string[];
  technologies: string[];
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
  verificationUrl: string;
  iconType: "selenium" | "java" | "istqb" | "agile";
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  text: string;
  avatarUrl: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  readTime: string;
  tags: string[];
  category: string;
}
