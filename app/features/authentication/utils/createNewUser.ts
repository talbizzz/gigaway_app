import { doc, setDoc } from "firebase/firestore";
import { db } from "../../../firebase";
import { User } from "../../../types/UserType";

export const createNewUser = async (user: User) => {
  // Create new user in firestore
  const userDocRef = doc(db, "users", user.id);
  await setDoc(userDocRef, user);
  console.log("User " + user.id + " created");
};
