import { saveActivityToFirestore } from "../../../core/utils/saveActivityToFirestore";
import { saveMediaToStorage } from "../../../core/utils/saveMediaToStorage";
import { Gig } from "../../../types/activities/GigType";

export const uploadNewGig = async (newGig: Gig) => {
  try {
    const medias = newGig.medias || [];
    console.log("Uploading medias for new gig:", medias);
    const response = await saveMediaToStorage(medias, "gigs");
    console.log("Media upload response:", response);
    const gigWithMedia = {
      ...newGig,
      medias: response,
    };
    console.log("uploading new gig with media:", gigWithMedia);
    await saveActivityToFirestore(gigWithMedia, "gig");
  } catch (error) {
    console.error("Error uploading new gig:", error);
  }
};
