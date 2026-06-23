export interface PortfolioItem {
  id: number;
  title: string;
  category: string;
  type: "image" | "video" | "livestream";
  thumbnail: string;
  src: string;
  img?: string; // Optional field for image URL if type is "image"
  description: string;
  date: string;
  location: string;
  attendees?: string;
  services: string[];
  tags: string[];
  featured?: boolean;
}

export type ViewMode = "grid" | "masonry";
export type SortBy = "newest" | "oldest" | "title";
