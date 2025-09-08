import { saveActivityToFirestore } from "../../../core/utils/saveActivityToFirestore";
import { saveMediaToStorage } from "../../../core/utils/saveMediaToStorage";
import { Trip } from "../../../types/activities/TripType";

export const uploadNewTrip = async (newTrip: Trip) => {
  try {
    const medias = newTrip.medias || [];
    console.log("Uploading medias for new trip:", medias);
    const response = await saveMediaToStorage(medias, "trips");
    console.log("Media upload response:", response);
    const tripWithMedia = {
      ...newTrip,
      medias: response,
    };
    console.log("uploading new trip with media:", tripWithMedia);
    await saveActivityToFirestore(tripWithMedia, "trip");

    return tripWithMedia;
  } catch (error) {
    console.error("Error uploading new trip:", error);
  }
};
