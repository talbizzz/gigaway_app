import { saveActivityToFirestore } from "../../../core/utils/saveActivityToFirestore";
import { saveMediaToStorage } from "../../../core/utils/saveMediaToStorage";
import { Service } from "../../../types/activities/ServiceType";
import { Media } from "../../../types/MediaType";

export const uploadNewService = async (
  newService: Service,
  medias: Media[]
) => {
  try {
    console.log("Uploading medias for new service:", medias);
    const uploadedMedias = await saveMediaToStorage(medias, "services");
    console.log("Media upload response:", uploadedMedias);

    const serviceWithMedia = {
      ...newService,
      mediaUrls: uploadedMedias.map((media) => media.uri),
    };
    console.log("uploading new service with media:", serviceWithMedia);
    await saveActivityToFirestore(serviceWithMedia, "service");

    return serviceWithMedia;
  } catch (error) {
    console.error("Error uploading new service:", error);
  }
};
