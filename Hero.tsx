export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string;
  badge?: string;
}

export interface Destination {
  id: string;
  name: string;
  region: "domestic" | "international";
  image: string;
  duration: string;
  priceStarts: string;
  highlights: string[];
  description: string;
}

export interface Package {
  id: string;
  name: string;
  category: "family" | "honeymoon" | "pilgrimage" | "adventure" | "international" | "luxury";
  image: string;
  duration: string;
  priceStarts: string;
  route: string;
  features: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  stars: number;
  date: string;
  comment: string;
  avatar: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface GalleryItem {
  id: string;
  url: string;
  caption: string;
  category: "beaches" | "mountains" | "heritage" | "happy-travelers" | "transport";
}

export interface AIItinerary {
  title: string;
  tagline: string;
  overview: string;
  highlights: string[];
  days: {
    day: number;
    title: string;
    activities: {
      time: string;
      title: string;
      description: string;
    }[];
  }[];
  localTips: string[];
}
