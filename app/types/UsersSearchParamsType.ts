import { Location } from "./UserType";

export type UsersSearchParams = {
  userId: string;
  userInfos: {
    username: string;
    name: string;
    location: Location;
    profession: string;
    profilePictureUrl?: string;
  };
  namesSearchArray: string[];
  type: "user";
};
