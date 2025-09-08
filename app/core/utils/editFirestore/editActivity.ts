import { doc, updateDoc } from "firebase/firestore";
import { db } from "../../../firebase";
import { Activity } from "../../../types/ActivityType";
import { DeepPaths } from "./utils";

export const editActivity = async (
  activityId: string,
  newData: Partial<{ [K in DeepPaths<Activity>]: any }>
): Promise<void> => {
  try {
    await updateDoc(doc(db, "/activities/", activityId), newData);
  } catch (error) {
    console.error("Error updating activity:", error);
    throw new Error(`Failed to update activity: ${error}`);
  }
};
