export type Service = {
  id: string;
  userId: string;
  title?: string;
  description?: string;
  category?: string; // e.g., "consulting", "design", "development"
  location?: Location | "remote";
  price?: number;
  currency?: string;
};
