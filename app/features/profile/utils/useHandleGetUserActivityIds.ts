import { doc, onSnapshot } from "firebase/firestore";
import { useEffect, useState } from "react";
import { db } from "../../../firebase";
import { useMainStore } from "../../../store/mainStore";
import { getUserId } from "../../../store/userSlice";
import { User } from "../../../types/UserType";

export const useHandleGetUserActivityIds = () => {
  const userId = useMainStore(getUserId);
  const [userActivityIds, setUserActivityIds] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!userId) return;

    setIsLoading(true);
    const unsubscribe = onSnapshot(
      doc(db, "users", userId),
      (docSnapshot) => {
        const userDoc = docSnapshot.data() as User;
        if (userDoc) {
          setUserActivityIds(userDoc.linkedIds?.activityIds || []);
          setIsLoading(false);
        } else {
          setError("User document not found");
          setIsLoading(false);
        }
      },
      (error) => {
        setError(error.message);
        setIsLoading(false);
      }
    );

    return () => unsubscribe();
  }, [userId]);

  return { userActivityIds, isLoading, error };
};
