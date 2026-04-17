export interface Profile {
  _id?: string;
  name: string;
  role: string;
  summary: string;
  location: string;
  email: string;
  phone: string;
  availability: string;
  resumeUrl: string;
  socialLinks: SocialLink[];
  experiences: ExperienceItem[];
  education: EducationItem[];
  skills: SkillCategory[];
  projects: ProjectItem[];
  settings: {
    darkModeDefault: boolean;
  };
}

export interface SocialLink {
  label: string;
  url: string;
}

export interface ExperienceItem {
  company: string;
  role: string;
  duration: string;
  highlights: string[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  duration: string;
  details: string;
}

export interface SkillCategory {
  title: string;
  skills: string[];
}

export interface ProjectItem {
  title: string;
  description: string;
  technologies: string[];
  projectUrl: string;
  repositoryUrl: string;
}

export interface ContactPayload {
  fullName: string;
  email: string;
  subject: string;
  message: string;
}

export interface AuthResponse {
  token: string;
  user: {
    id: string;
    name: string;
    email: string;
    role: string;
  };
}

export interface ContactMessage {
  _id: string;
  fullName: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
}
