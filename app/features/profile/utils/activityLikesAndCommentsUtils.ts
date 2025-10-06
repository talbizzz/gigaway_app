import { arrayRemove, arrayUnion, doc, setDoc } from "firebase/firestore";
import { v4 as uuid } from "uuid";
import { editActivity } from "../../../core/utils/editFirestore/editActivity";
import { db } from "../../../firebase";
import { Comment } from "../../../types/CommentType";

export const uploadActivityLike = async (
  activityId: string,
  userId: string
) => {
  try {
    if (!activityId || !userId) {
      throw new Error("Invalid parameters for uploading like");
    }
    await editActivity(activityId, {
      ["likeIds"]: arrayUnion(userId),
    });
  } catch (error) {
    console.error("Error uploading like:", error);
    throw error;
  }
};

export const removeActivityLike = async (
  activityId: string,
  userId: string
) => {
  try {
    if (!activityId || !userId) {
      throw new Error("Invalid parameters for removing like");
    }
    await editActivity(activityId, {
      ["likeIds"]: arrayRemove(userId),
    });
  } catch (error) {
    console.error("Error removing like:", error);
    throw error;
  }
};

export const uploadActivityComment = async (
  activityId: string,
  commentContent: string,
  userId: string
) => {
  try {
    if (!activityId || !commentContent || !userId) {
      throw new Error("Invalid parameters for uploading comment");
    }
    if (!commentContent.trim()) {
      throw new Error("Comment content cannot be empty"); // Avoid uploading empty comments
    }
    const comment: Comment = {
      id: uuid(),
      activityId,
      content: commentContent,
      userId,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    // Save the comment document
    await setDoc(doc(db, "comments", comment.id), comment);

    // Add the comment ID to the activity's commentIds array
    await editActivity(activityId, {
      ["commentIds"]: arrayUnion(comment.id),
    });
    
    return comment;
  } catch (error) {
    console.error("Error uploading comment:", error);
    throw error;
  }
};
