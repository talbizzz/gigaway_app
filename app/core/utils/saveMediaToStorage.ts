import { getDownloadURL, ref, uploadBytes } from "firebase/storage";
import { storage } from "../../firebase";
import { useMainStore } from "../../store/mainStore";
import { Media } from "../../types/MediaType";

/**
 * Uploads media files to Firebase Storage and returns their download URLs
 * @param medias - Array of media objects containing local URIs
 * @param folderPath - Optional folder path in storage (e.g., 'posts', 'profiles')
 * @param userId - Optional user ID to organize files by user
 * @returns Promise<Media[]> - Array of media objects with Firebase Storage URLs
 */
export const saveMediaToStorage = async (
  medias: Media[],
  folderPath: string = "media",
  uid?: string
): Promise<Media[]> => {
  const state = useMainStore.getState();
  const userId = uid || state.userId;
  if (!medias || medias.length === 0) {
    console.warn("No media to upload");
    return [];
  }
  if (!userId) {
    console.error("User ID is required to upload media");
    throw new Error("User ID is required");
  }
  const uploadPromises = medias.map(async (media) => {
    try {
      // Create a unique filename using timestamp and media type
      const timestamp = Date.now();
      const fileExtension = media.type === "video" ? "mp4" : "jpg";
      const fileName = `${timestamp}_${Math.random()
        .toString(36)
        .substr(2, 9)}.${fileExtension}`;

      // Construct storage path
      const storagePath = `${folderPath}/${userId}/${fileName}`;

      const storageRef = ref(storage, storagePath);

      // Convert URI to blob for upload
      const response = await fetch(media.uri);
      const blob = await response.blob();

      // Upload to Firebase Storage
      const snapshot = await uploadBytes(storageRef, blob);

      // Get download URL
      const downloadURL = await getDownloadURL(snapshot.ref);

      return {
        ...media,
        uri: downloadURL, // Replace local URI with Firebase Storage URL
        id: snapshot.ref.fullPath, // Use storage path as ID for easier management
      };
    } catch (error) {
      console.error("Error uploading media:", error);
      throw new Error(`Failed to upload media: ${error}`);
    }
  });

  try {
    const uploadedMedias = await Promise.all(uploadPromises);
    return uploadedMedias;
  } catch (error) {
    console.error("Error uploading one or more media files:", error);
    throw error;
  }
};

/**
 * Uploads a single media file to Firebase Storage
 * @param media - Single media object containing local URI
 * @param folderPath - Optional folder path in storage
 * @param userId - Optional user ID to organize files by user
 * @returns Promise<Media> - Media object with Firebase Storage URL
 */
export const saveMediaToFirestoreSingle = async (
  media: Media,
  folderPath: string = "media",
  userId?: string
): Promise<Media> => {
  const result = await saveMediaToStorage([media], folderPath, userId);
  return result[0];
};

/**
 * Helper function to get file extension based on media type
 * @param mediaType - Type of media ('image' | 'video')
 * @returns string - File extension
 */
const getFileExtension = (mediaType: "image" | "video"): string => {
  return mediaType === "video" ? "mp4" : "jpg";
};

/**
 * Helper function to generate unique filename
 * @param mediaType - Type of media
 * @returns string - Unique filename
 */
const generateUniqueFilename = (mediaType: "image" | "video"): string => {
  const timestamp = Date.now();
  const randomString = Math.random().toString(36).substr(2, 9);
  const extension = getFileExtension(mediaType);
  return `${timestamp}_${randomString}.${extension}`;
};
