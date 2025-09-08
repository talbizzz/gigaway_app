export type User = {
  id: string;
  type: "artist" | "business";
  username: string;
  personalInfo: {
    name: string;
    familyName: string;
    email: string;
    profession?: string;
    phoneNumber?: string;
    birthday?: string; // ISO date string
    location?: Location;
  };
  profileDetails?: {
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
  flags?: {
    personalInfoCompleted?: boolean;
    profileDetailsCompleted?: boolean;
  };
  linkedIds?: {
    activityIds?: string[]; // Array of activity IDs associated with this user
    folowingIds?: string[]; // Array of user IDs that this user is following
    followersIds?: string[]; // Array of user IDs that are following this user
  };
  availabilityFlags?: AvailabilityFlags;
};

export type AvailabilityFlags = {
  isAvailableForCoffee?: boolean;
  isAvailableForAccomodationSharing?: boolean;
};

export type Location = {
  city: string;
};
