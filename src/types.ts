export interface Metric {
  value: string;
  number: number;
  suffix: string;
  label: string;
}

export interface ServiceDetail {
  id: string; // "01", "02", etc.
  title: string;
  capabilities: string[];
  description: string;
  longDescription: string;
  visualHighlight: string; // Gradient color or visual representation helper
}

export interface Project {
  id: string;
  title: string;
  client: string;
  category: string;
  tags: string[];
  description: string;
  challenge: string;
  solution: string;
  results: string[];
  deliverables: string[];
  bannerColor: string; // Hex or gradient representing the project
  stat: string; // Notable impact stat, e.g., "140% Conv Rate"
}

export interface ProcessStep {
  id: string; // "01", "02", etc.
  title: string;
  description: string;
  details: string[];
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
  tags: string[];
}
