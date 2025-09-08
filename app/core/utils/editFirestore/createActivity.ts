import { doc, setDoc } from "firebase/firestore";
import { db } from "../../../firebase";
import { Activity } from "../../../types/ActivityType";

export const createActivity = async (
  activityId: string,
  activityData: Activity
) => {
  await setDoc(doc(db, "/activities/" + activityId), activityData);
};
