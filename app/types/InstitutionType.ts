export type Institution = {
  id: string;
  location: Location;
  name: string;
  description?: string;
  contactInfo?: {
    email?: string;
    phoneNumber?: string;
    websiteUrl?: string;
  };
  createdAt?: string; // ISO date string
  updatedAt?: string; // ISO date string
  institutionType:
    | "university"
    | "college"
    | "organization"
    | "non-profit"
    | "government"
    | "theater"
    | "museum"
    | "library"
    | "culturalCenter";
  socialLinks?: {
    facebook?: string;
    instagram?: string;
    twitter?: string;
    linkedin?: string;
    youtube?: string;
    tiktok?: string;
  };
  logoUrl?: string; // URL to the institution's logo
  additionalInfo?: {
    accreditation?: string; // e.g., "accredited by XYZ"
    foundingDate?: string; // ISO date string
    missionStatement?: string; // Brief description of the institution's mission
    notableAchievements?: string[]; // List of notable achievements or recognitions
  };
  servicesOffered?: string[]; // List of services or programs offered by the institution
};
