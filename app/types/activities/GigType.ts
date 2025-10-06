import { Media } from "../MediaType";
import { Location } from "../UserType";

export type Gig = {
  title: string;
  description?: string;
  role?: string;
  startDate: string; // ISO date string
  endDate: string; // ISO date string
  location?: Location;
  links?: {
    label: string;
    url: string;
  }[];
  medias?: Media[];
};
