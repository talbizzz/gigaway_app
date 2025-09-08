import { doc, onSnapshot } from "firebase/firestore";
import { useEffect, useState } from "react";
import { db } from "../../../firebase";
import { Activity } from "../../../types/ActivityType";

export const useHandleGetUserActivity = (activityId?: string) => {
  const [userActivity, setUserActivity] = useState<Activity>();
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!activityId) {
      setIsLoading(false);
      return;
    }

    const sub = onSnapshot(
      doc(db, "activities", activityId),
      (doc) => {
        if (doc.exists()) {
          setUserActivity(doc.data() as Activity);
          setIsLoading(false);
        } else {
          setError("Activity not found");
          setIsLoading(false);
        }
      },
      (error) => {
        setError(error.message);
        setIsLoading(false);
      }
    );

    () => sub();
  }, [activityId]);
  return { userActivity, isLoading, error };
};
