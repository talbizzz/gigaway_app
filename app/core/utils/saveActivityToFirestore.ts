import { arrayUnion } from "firebase/firestore";
import { v4 as uuid } from "uuid";
import { useMainStore } from "../../store/mainStore";
import { Activity } from "../../types/ActivityType";
import { Gig } from "../../types/activities/GigType";
import { Post } from "../../types/activities/PostType";
import { Review } from "../../types/activities/ReviewType";
import { Service } from "../../types/activities/ServiceType";
import { Trip } from "../../types/activities/TripType";
import { createActivity } from "./editFirestore/createActivity";
import { editUser } from "./editFirestore/editUser";

export const saveActivityToFirestore = async (
  activityContent: Review | Trip | Post | Service | Gig,
  activityType: "review" | "trip" | "post" | "service" | "gig"
): Promise<Activity> => {
  const state = useMainStore.getState();
  const userId = state.userId;
  const activityId = uuid();

  if (!userId) {
    console.error("User ID is required to save activity");
    throw new Error("User ID is required");
  }

  const activity: Activity = {
    id: activityId,
    userId,
    type: activityType,
    content: activityContent,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  try {
    console.log("Saving activity to Firestore:", activityId);
    await createActivity(activityId, activity);
    console.log("updating user with new activity ID:", userId);
    await editUser(userId, {
      [`linkedIds.activityIds`]: arrayUnion(activityId),
    });
    return { ...activity };
  } catch (error) {
    console.error("Error saving activity to Firestore:", error);
    throw new Error(`Failed to save activity: ${error}`);
  }
};
