import { Location } from "./UserType";

export type TripType = {
  id: string;
  userId: string;
  title?: string;
  location?: Location;
  recommendationPreferencesFlags?: {
    lookingForAccommodations?: boolean;
    lookingForActivities?: boolean;
    shareAccommodation?: boolean;
    openToMeet?: boolean;
  };
  description?: string;
  purpose?: "professional" | "personal";
  startDate: string; // ISO date string
  endDate: string; // ISO date string
  createdAt?: string; // ISO date string
  updatedAt?: string; // ISO date string
  tripMemberIds?: string[]; // Array of user IDs
};
