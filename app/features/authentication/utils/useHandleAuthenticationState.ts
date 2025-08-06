import { onAuthStateChanged } from "firebase/auth";
import { useEffect } from "react";
import { auth } from "../../../firebase";
import { useMainStore } from "../../../store/mainStore";

export const useHandleAuthenticationState = () => {
  const setUserId = useMainStore((state) => state.setUserId);
  const setUser = useMainStore((state) => state.setUser);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      console.log(
        "Authentication state changed:",
        firebaseUser ? `User ${firebaseUser.uid}` : "No user"
      );

      if (firebaseUser) {
        // User is signed in
        setUserId(firebaseUser.uid);
      } else {
        // User is signed out
        setUserId(undefined);
        setUser(undefined);
      }
    });

    // Cleanup function
    return () => {
      console.log("Cleaning up authentication state listener");
      unsubscribe();
    };
  }, [setUserId, setUser]);
};
