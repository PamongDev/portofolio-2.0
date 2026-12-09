export interface ProjectLinks {
  live?: string;
  github?: string;
  documentation?: string;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  year: string;
  featured: boolean;
  role: string;
  description: string;
  highlights: string[];
  technologies: string[];
  thumbnail: string;
  gallery: string[];
  links: ProjectLinks;
}