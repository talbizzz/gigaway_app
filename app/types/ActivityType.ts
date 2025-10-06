import { Gig } from "./activities/GigType";
import { Post } from "./activities/PostType";
import { Review } from "./activities/ReviewType";
import { Service } from "./activities/ServiceType";
import { Trip } from "./activities/TripType";

export type Activity = {
  id: string;
  userId: string;
  type: ActivityType;
  content: Review | Trip | Post | Service | Gig; // The actual post content, can be a review, trip, post, or service
  createdAt?: string; // ISO date string
  updatedAt?: string; // ISO date string
  commentIds?: string[];
  likeIds?: string[]; // Array of user IDs who liked the activity
};

export type ActivityType = "post" | "review" | "service" | "trip" | "gig";
