export interface Project {
  id: string;
  title: string;
  subtitle?: string;
  description: string;
  features: string[];
  techStack: string[];
  githubUrl: string;
  demoUrl?: string;
  glowColor: string;
}

export interface Skill {
  name: string;
  level: number; // 0-100%
  category: "frontend" | "backend" | "ai-ml";
  iconName: string;
}

export interface TimelineItem {
  id: string;
  title: string;
  category: "internship" | "hackathon" | "certification" | "workshop";
  organization: string;
  date: string;
  description: string;
}
