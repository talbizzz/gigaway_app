import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../../firebase";

export const loginUser = async (email: string, password: string) => {
  try {
    const data = await signInWithEmailAndPassword(auth, email, password);
    return data.user;
  } catch (error) {
    console.log(error);
  }
};
