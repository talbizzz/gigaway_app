import { editUser } from "../../../connect/editUser";
import { saveMediaToStorage } from "../../../core/utils/saveMediaToStorage";
import { Media } from "../../../types/MediaType";
import { editUserSearchParams } from "../../authentication/utils/addUserSearchParams";

export const uploadUserNewProfilePicture = async (media: Media) => {
  if (!media) return;
  console.log("adding new profile picture to storage", media);
  const savedMedias = await saveMediaToStorage([media], "profiles");

  console.log("adding url to firestore", savedMedias);
  await editUser({ ["profileDetails.profilePictureUrl"]: savedMedias[0].uri });
  await editUserSearchParams({
    "userInfos.profilePictureUrl": savedMedias[0].uri,
  });

  console.log("profile picture updated successfully");
};
