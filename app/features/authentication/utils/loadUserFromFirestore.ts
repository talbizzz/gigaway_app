import { doc, getDoc } from "firebase/firestore";
import { db } from "../../../firebase";

export const loadUserFromFirestore = async (uid: string) => {
  try {
    const userDocRef = doc(db, "users", uid);
    const user = await getDoc(userDocRef);
    return user.data();
  } catch (error) {
    console.log(error);
  }
};
