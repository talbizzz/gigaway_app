import { Media } from "../MediaType";
import { Location } from "../UserType";

export type Trip = {
  title?: string;
  description?: string;
  purpose?: "professional" | "personal";
  startDate: string; // ISO date string
  endDate: string; // ISO date string
  location: Location;
  tripMemberIds?: string[]; // Array of user IDs
  medias?: Media[]; // Array of media objects
};
