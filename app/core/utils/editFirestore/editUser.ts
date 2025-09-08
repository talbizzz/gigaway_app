import { doc, updateDoc } from "firebase/firestore";
import { db } from "../../../firebase";
import { User } from "../../../types/UserType";
import { DeepPaths } from "./utils";

export const editUser = async (
  userId: string,
  newData: Partial<{ [K in DeepPaths<User>]: any }>
): Promise<void> => {
  try {
    await updateDoc(doc(db, "/users/", userId), newData);
  } catch (error) {
    console.error("Error updating user:", error);
    throw new Error(`Failed to update user: ${error}`);
  }
};
