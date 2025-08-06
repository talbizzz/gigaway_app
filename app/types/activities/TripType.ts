import { Location } from "../UserType";

export type Trip = {
  title?: string;
  description?: string;
  purpose?: "professional" | "personal";
  startDate: string; // ISO date string
  endDate: string; // ISO date string
  location: Location;
  tripMemberIds?: string[]; // Array of user IDs
};
