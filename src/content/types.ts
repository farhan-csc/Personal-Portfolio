import { site } from './site';

export type Localized = {
  id: string;
  en?: string;
};

export type ProjectCategory = 'web' | 'mobile' | 'other';

export type ProjectImage = {
  src: string;
  alt: Localized;
};

export type Project = {
  slug: string;
  title: Localized;
  summary: Localized;
  description: Localized;
  nextSteps?: Localized[];
  category: ProjectCategory;
  techStack: string[];
  cover: string;
  coverAlt: Localized;
  gallery: ProjectImage[];
  demoUrl?: string;
  repoUrl?: string;
  videoUrl?: string;
  featured: boolean;
  year: number;
  role: Localized;
};

export type ServiceCategory = {
  slug: string;
  name: Localized;
  requiresEthicsConsent: boolean;
  description: Localized;
};

export type Service = {
  slug: string;
  category: string;
  name: Localized;
  description: Localized;
  priceFrom: number;
  estDays: { min: number; max: number };
  active: boolean;
};

export type Testimonial = {
  id: string;
  authorName: string;
  authorOrigin: Localized;
  content: Localized;
  serviceSlug?: string;
};

export type Faq = {
  id: string;
  question: Localized;
  answer: Localized;
};

export const whatsappLink = (message: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
