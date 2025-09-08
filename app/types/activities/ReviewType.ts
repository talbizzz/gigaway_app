export type Review = {
  reviewType: "user" | "service" | "trip" | "institution"; // Type of entity being reviewed
  targetId: string; // User ID, Service ID, or Trip ID or Institution ID being reviewed
  rating: number;
  description?: string;
  isAnonymous?: boolean; // Whether the review is anonymous
};
