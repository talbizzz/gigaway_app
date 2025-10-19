export type Review = {
  title: string;
  reviewType: "service" | "institution"; // Type of entity being reviewed
  targetId: string; // Service ID or Institution ID being reviewed
  rating: number;
  description?: string;
  isAnonymous?: boolean; // Whether the review is anonymous
};
