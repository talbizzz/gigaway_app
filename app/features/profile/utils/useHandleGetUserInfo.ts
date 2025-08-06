import { doc, getDoc } from "firebase/firestore";
import { useEffect, useState } from "react";
import { db } from "../../../firebase";
import { useMainStore } from "../../../store/mainStore";
import { getUser } from "../../../store/userSlice";
import { User } from "../../../types/UserType";

export const useHandleGetUserInfo = (userId?: string): User | undefined => {
  const [user, setUser] = useState<User | undefined>();
  const currentUser = useMainStore(getUser);

  useEffect(() => {
    const fetchUser = async () => {
      // If no userId is provided, use the current user from the store
      if (!userId) {
        setUser(currentUser);
        return;
      }

      // If userId is provided, fetch the user from Firestore
      const firestoreUser = await getFirestoreUserForId(userId);
      setUser(firestoreUser);
    };

    fetchUser();
  }, [userId, currentUser]);

  return user;
};

export const getFirestoreUserForId = async (userId: string) => {
  if (!userId) {
    return undefined;
  }
  const userDocRef = doc(db, "users", userId);
  const user = await getDoc(userDocRef);
  const firestoreUser = user.data() as User;

  return firestoreUser ? firestoreUser : undefined;
};
