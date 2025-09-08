import { saveActivityToFirestore } from "../../../core/utils/saveActivityToFirestore";
import { saveMediaToStorage } from "../../../core/utils/saveMediaToStorage";
import { Post } from "../../../types/activities/PostType";
import { Media } from "../../../types/MediaType";

export const uploadNewPost = async (newPost: Post, medias: Media[]) => {
  try {
    console.log("Uploading medias for new post:", medias);
    const uploadedMedias = await saveMediaToStorage(medias, "posts");
    console.log("Media upload response:", uploadedMedias);
    const postWithMedia = {
      ...newPost,
      mediaUrls: uploadedMedias,
    };
    console.log("uploading new post with media:", postWithMedia);
    await saveActivityToFirestore(postWithMedia, "post");

    return postWithMedia;
  } catch (error) {
    console.error("Error uploading new post:", error);
  }
};
function uuid() {
  throw new Error("Function not implemented.");
}
