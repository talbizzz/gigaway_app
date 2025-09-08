import { collection, onSnapshot, query, where } from "firebase/firestore";
import { useEffect, useState } from "react";
import { db } from "../../../firebase";
import { User } from "../../../types/UserType";

export const useHandleGetMultipleUsers = (userIds: string[]) => {
  const [users, setUsers] = useState<Record<string, User>>({});
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!userIds || userIds.length === 0) {
      setUsers({});
      setIsLoading(false);
      return;
    }

    // Remove duplicates
    const uniqueUserIds = [...new Set(userIds)];

    if (uniqueUserIds.length === 0) {
      setUsers({});
      setIsLoading(false);
      return;
    }

    setIsLoading(true);

    // Firestore 'in' query has a limit of 10 items, so we need to batch if more than 10 users
    const batches: string[][] = [];
    for (let i = 0; i < uniqueUserIds.length; i += 10) {
      batches.push(uniqueUserIds.slice(i, i + 10));
    }

    if (batches.length === 0) {
      setUsers({});
      setIsLoading(false);
      return;
    }

    // Create promises for each batch
    const unsubscribeFunctions: (() => void)[] = [];
    const userMap: Record<string, User> = {};

    let completedBatches = 0;

    batches.forEach((batch) => {
      const unsub = onSnapshot(
        query(collection(db, "users"), where("id", "in", batch)),
        (snapshot) => {
          snapshot.docs.forEach((doc) => {
            const userData = doc.data() as User;
            userMap[userData.id] = userData;
          });

          completedBatches++;
          if (completedBatches === batches.length) {
            setUsers({ ...userMap });
            setIsLoading(false);
          }
        },
        (error) => {
          setError(error.message);
          setIsLoading(false);
        }
      );

      unsubscribeFunctions.push(unsub);
    });

    // Cleanup function
    return () => {
      unsubscribeFunctions.forEach((unsub) => unsub());
    };
  }, [JSON.stringify(userIds)]);

  return { users, isLoading, error };
};
