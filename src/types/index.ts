export interface Project {
  id: string;
  number: string;
  title: string;
  client: string;
  year: string;
  category: string;
  tags: string[];
  description: string;
  challenge: string;
  solution: string;
  heroImage: string;
  galleryImages: string[];
  accentColor: string;
  award?: string;
  stats?: { label: string; value: string }[];
}

export interface Service {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  previewImage: string;
  interactiveBadge: string;
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string[];
  category: string;
  date: string;
  readTime: string;
  coverImage: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  tags: string[];
}

export interface Experiment {
  id: string;
  title: string;
  subtitle: string;
  type: 'magnetic' | 'liquid' | 'distortion' | 'morph' | 'tilt' | 'marquee';
  tags: string[];
}

export interface TeamMember {
  name: string;
  role: string;
  image: string;
  bio: string;
}

export type CursorState = 'default' | 'hover' | 'view' | 'drag' | 'explore' | 'text';
