import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../../firebase";
import { useMainStore } from "../../../store/mainStore";
import {
  getRegistrationCompleted,
  getRegistrationData,
} from "../../../store/registrationSlice";
import { User } from "../../../types/UserType";
import { addUserSearchParams } from "./addUserSearchParams";
import { createNewUser } from "./createNewUser";

export const useHandleUserRegistration = () => {
  const registrationCompleted = useMainStore(getRegistrationCompleted);
  const regitsrationData = useMainStore(getRegistrationData);
  const setUser = useMainStore((state) => state.setUser);
  const setUserId = useMainStore((state) => state.setUserId);
  if (registrationCompleted) {
    // Handle user registration
  }

  const registerUser = async (username: string, email: string, pwd: string) => {
    try {
      console.log("Registering user with email:", email);
      // Register user
      const data = await createUserWithEmailAndPassword(auth, email, pwd);
      // Save user data
      if (!data.user) {
        console.error("User registration failed, no user data returned.");
        return;
      }
      const user: User = {
        id: data.user.uid,
        type: "artist", // Default type, can be changed later
        username,
        personalInfo: {
          name: regitsrationData.name,
          profession: regitsrationData.profession,
          email: email,
          phoneNumber: regitsrationData.phoneNumber,
          birthday: regitsrationData.birthday,
          location: regitsrationData.location,
        },
        flags: {
          personalInfoCompleted: true,
          profileDetailsCompleted: false,
        },
      };
      console.log("User data to save:", user);
      await createNewUser(user as User);
      await addUserSearchParams(user as User);
      setUser(user as User);
      setUserId(data.user.uid);
    } catch (error) {
      console.error("Error registering user:", error);
      throw error; // Re-throw to handle it in the component
    }
  };

  return { registerUser };
};
