import { Media } from "../MediaType";
import { Location } from "../UserType";

export type Post = {
  title?: string;
  description: string;
  location?: Location;
  medias?: Media[];
};
