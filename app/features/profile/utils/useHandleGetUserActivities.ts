import { collection, onSnapshot, query, where } from "firebase/firestore";
import { useEffect, useMemo, useState } from "react";
import { db } from "../../../firebase";
import { Activity, ActivityType } from "../../../types/ActivityType";

export const useHandleGetUserActivities = (userActivityIds?: string[]) => {
  const [userActivities, setUserActivities] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(true);

  // Handle empty or undefined userActivityIds
  const hasValidIds = userActivityIds && userActivityIds.length > 0;

  useEffect(() => {
    if (!hasValidIds) {
      setUserActivities([]);
      setLoading(false);
      return;
    }

    // Split into chunks of 10 to handle Firestore's "in" operator limit
    const chunks = [];
    for (let i = 0; i < userActivityIds.length; i += 10) {
      chunks.push(userActivityIds.slice(i, i + 10));
    }

    // Use a Map to track activities from each chunk
    const activitiesMap = new Map<string, Activity>();
    let initializedChunks = 0;

    const unsubscribeFunctions = chunks.map((chunk, chunkIndex) => {
      return onSnapshot(
        query(collection(db, "activities"), where("id", "in", chunk)),
        (snapshot) => {
          const activities = snapshot.docs.map((doc) => ({
            id: doc.id,
            ...doc.data(),
          })) as Activity[];

          // Update activities from this chunk
          activities.forEach((activity) => {
            activitiesMap.set(activity.id, activity);
          });

          // Remove activities that are no longer in this chunk (in case they were deleted)
          const currentActivityIds = activities.map((a) => a.id);
          chunk.forEach((id) => {
            if (!currentActivityIds.includes(id)) {
              activitiesMap.delete(id);
            }
          });

          // Check if this is the first snapshot for this chunk
          if (
            snapshot.metadata.fromCache === false ||
            initializedChunks < chunks.length
          ) {
            initializedChunks = Math.max(initializedChunks, chunkIndex + 1);
          }

          // Update state with all activities
          setUserActivities(Array.from(activitiesMap.values()));

          if (initializedChunks >= chunks.length) {
            setLoading(false);
          }
        }
      );
    });

    return () => {
      unsubscribeFunctions.forEach((unsubscribe) => unsubscribe());
    };
  }, [hasValidIds, JSON.stringify(userActivityIds)]);

  const activitiesSortedByDate = useMemo(() => {
    return [...userActivities].sort((a, b) => {
      const dateA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
      const dateB = b.createdAt ? new Date(b.createdAt).getTime() : 0;
      return dateB - dateA; // Sort descending by date
    });
  }, [userActivities]);

  const activitiesByType: Record<ActivityType, Activity[]> = useMemo(
    () => ({
      post: activitiesSortedByDate.filter((a) => a.type === "post"),
      review: activitiesSortedByDate.filter((a) => a.type === "review"),
      service: activitiesSortedByDate.filter((a) => a.type === "service"),
      trip: activitiesSortedByDate.filter((a) => a.type === "trip"),
      gig: activitiesSortedByDate.filter((a) => a.type === "gig"),
    }),
    [activitiesSortedByDate]
  );

  return { activitiesByType, loading };
};
