import twofoldData from "@/data/data.twofold.json";

export interface Category {
  id: number;
  name: string;
  slug: string;
  tagline: string;
  description: string;
  heroImage: string;
  coverImage: string;
  link: string;
  priceRange: string;
  serviceLabels: string[];
  order: number;
  isActive: boolean;
}

export interface Service {
  id: number;
  categoryId: number;
  categorySlug: string;
  name: string;
  slug: string;
  shortDescription: string;
  description: string;
  priceFrom: number | null;
  priceTo: number | null;
  currency: string;
  features: string[];
  images: string[];
  badge: string | null;
  order: number;
  isActive: boolean;
}

export interface Package {
  id: number;
  name: string;
  slug: string;
  price: number;
  currency: string;
  features: string[];
  popular?: boolean;
  order: number;
  isActive: boolean;
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  caption: string;
  image: string;
}

export interface Testimonial {
  id: number;
  name: string;
  service: string;
  text: string;
  image: string;
  rating: number;
}

export interface FAQ {
  question: string;
  answer: string;
}

export const getSiteData = () => twofoldData;

export const getCategories = (): Category[] => twofoldData.categories;

export const getCategoryBySlug = (slug: string): Category | undefined =>
  twofoldData.categories.find((c) => c.slug === slug);

export const getServices = (): Service[] => twofoldData.services;

export const getServicesByCategory = (categorySlug: string): Service[] =>
  twofoldData.services.filter((s) => s.categorySlug === categorySlug);

export const getServiceBySlug = (
  categorySlug: string,
  serviceSlug: string
): Service | undefined =>
  twofoldData.services.find(
    (s) => s.categorySlug === categorySlug && s.slug === serviceSlug
  );

export const getPackages = (): Package[] => twofoldData.packages;

export const getPortfolio = (): PortfolioItem[] => twofoldData.portfolio;

export const getTestimonials = (): Testimonial[] => twofoldData.testimonials;

export const getFAQs = (): FAQ[] => twofoldData.faqs;

