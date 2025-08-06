import { doc, onSnapshot } from "firebase/firestore";
import { useEffect } from "react";
import { db } from "../../../firebase";
import { useMainStore } from "../../../store/mainStore";
import { getUserId } from "../../../store/userSlice";
import { User } from "../../../types/UserType";

export const useHandleLoadUser = () => {
  const userId = useMainStore(getUserId);
  const setUser = useMainStore((state) => state.setUser);

  useEffect(() => {
    if (!userId) {
      return;
    }

    const sub = onSnapshot(
      doc(db, "users/" + userId),
      async (documentSnapshot) => {
        const user = documentSnapshot.data() as User;
        setUser(user);
      }
    );
    return sub;
  }, [userId, setUser]);
};
