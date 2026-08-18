export interface Project {
    id: number;
    title: string;
    description: string;
    type: string;
    browserNav: string;
    browserSubtitle: string;
    browserHero: string;
    url: string;
    embedUrl: string; // Added for iframe embedding
    className: string;
    isLarge?: boolean;
  }
  
  export interface Capability {
    title: string;
    description: string;
  }