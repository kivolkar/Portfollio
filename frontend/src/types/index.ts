export interface Profile {
  _id: string;
  name: string;
  headline?: string;
  bio?: string;
  specializations?: string[];
  currentFocus?: string[];
  futureGoals?: string;
  profileImage?: string;
  resumeUrl?: string;
  socialLinks?: { platform: string; url: string }[];
}

export interface Skill {
  _id: string;
  name: string;
  category?: string;
  icon?: string;
  proficiency?: number;
  displayOrder?: number;
  featured?: boolean;
}

export interface Project {
  _id: string;
  title: string;
  slug: string;
  shortDescription?: string;
  longDescription?: string;
  technologies?: string[];
  githubUrl?: string;
  liveUrl?: string;
  thumbnail?: string;
  screenshots?: string[];
  featured?: boolean;
  status?: string;
  deepDiveContent?: {
    overview?: string;
    features?: string;
    architecture?: string;
    challenges?: string;
    solutions?: string;
  };
}

export interface Experience {
  _id: string;
  role: string;
  organization: string;
  startDate?: string;
  endDate?: string;
  isCurrent?: boolean;
  description?: string;
  achievements?: string[];
  technologies?: string[];
}
