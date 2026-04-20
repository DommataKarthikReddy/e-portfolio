export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  outcome: string;
  githubUrl?: string;
  imageUrl?: string;
}

export interface Skill {
  name: string;
  category: 'Technical' | 'Software' | 'Tools';
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  description: string;
}
