export type Review = {
  id: string;
  reviewerId: string; // User ID of the reviewer
  targetId: string; // User ID, Service ID, or Trip ID or Institution ID being reviewed
  rating: number;
  comment?: string;
  createdAt: string; // ISO date string
  updatedAt?: string; // ISO date string, optional for updates
  reviewType: "user" | "service" | "trip" | "institution"; // Type of entity being reviewed
  isAnonymous?: boolean; // Whether the review is anonymous
};
