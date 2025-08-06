export type Service = {
  title: string;
  description: string;
  category?: string; // e.g., "consulting", "design", "development"
  location?: Location | "remote";
  price?: number;
  currency?: string;
  mediaUrls?: string[];
};
