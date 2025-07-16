export type User = {
  id: string;
  type: "artist" | "business";
  personalInfo: {
    firstName: string;
    lastName: string;
    email: string;
    phoneNumber?: string;
    dateOfBirth?: string; // ISO date string
    location?: Location;
  };
  profileDetails: {
    profilePictureUrl?: string;
    bio?: string;
    websiteUrl?: string;
    socialLinks?: {
      facebook?: string;
      instagram?: string;
      twitter?: string;
      linkedin?: string;
    };
  };
};

export type Location = {
  address: string;
  number: string;
  city: string;
  state: string;
  country: string;
  postalCode: string;
};
