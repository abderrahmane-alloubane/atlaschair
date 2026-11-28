// Placeholder: shared types for the page data.

export interface Service {
  id: string;
  name: string;
  description: string;
  price: string;
  duration: string;
}

export interface Review {
  id: string;
  quote: string;
  name: string;
  meta: string;
  avatar?: string;
}

export interface GalleryImage {
  src: string;
  alt: string;
}

export type Locale = "en" | "fr" | "ar";
