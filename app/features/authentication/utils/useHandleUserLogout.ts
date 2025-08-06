import { signOut } from "firebase/auth";
import { auth } from "../../../firebase";
import { useMainStore } from "../../../store/mainStore";

export const useHandleUserLogout = () => {
  const setUserId = useMainStore((state) => state.setUserId);
  const setUser = useMainStore((state) => state.setUser);

  const handleLogout = async () => {
    try {
      console.log("Logging out user...");
      await signOut(auth);

      // Clear the store manually as well (the auth state listener will also do this)
      setUserId(undefined);
      setUser(undefined);

      console.log("User logged out successfully");
    } catch (error) {
      console.error("Error during logout:", error);
      throw error;
    }
  };

  return { handleLogout };
};
