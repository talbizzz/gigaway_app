import { Media } from "../MediaType";
import { Location } from "../UserType";

export type Service = {
  title: string;
  description: string;
  category?: string; // e.g., "consulting", "design", "development"
  location?: Location | "remote";
  price?: number;
  currency?: string;
  medias?: Media[]; // Array of media objects
};

export const serviceCategories = [
  "Consulting",
  "Design",
  "Development",
  "Marketing",
  "Photography",
  "Writing",
  "Translation",
  "Music",
  "Fitness",
  "Education",
  "Other",
];
