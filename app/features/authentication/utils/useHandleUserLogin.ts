import { useMainStore } from "../../../store/mainStore";
import { User } from "../../../types/UserType";
import { loadUserFromFirestore } from "./loadUserFromFirestore";
import { loginUser } from "./loginUser";

export const useHandleUserLogin = () => {
  const setUser = useMainStore((state) => state.setUser);
  const setUserId = useMainStore((state) => state.setUserId);

  const handleLoginUser = async (email: string, pwd: string) => {
    try {
      const userData = await loginUser(email, pwd);
      if (userData) {
        const user = await loadUserFromFirestore(userData.uid);
        if (user) {
          setUser(user as User);
          setUserId(userData.uid); // Use the Firebase Auth user ID
        } else {
          console.error("User not found in Firestore for UID:", userData.uid);
        }
      } else {
        console.error("Login failed, no user data returned");
      }
    } catch (error) {
      console.error("Error during login:", error);
    }
  };

  return { handleLoginUser };
};
