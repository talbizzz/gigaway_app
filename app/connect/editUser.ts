import { doc, updateDoc } from "firebase/firestore";
import { db } from "../firebase";
import { useMainStore } from "../store/mainStore";
import { getUserId } from "../store/userSlice";
import { User } from "../types/UserType";
import { DeepPaths } from "./utils";

export const editUser = async (
  changeObject: Partial<{ [K in DeepPaths<User>]: any }>,
  toChangeUserId?: string
) => {
  const state = useMainStore.getState();
  const userId = toChangeUserId ?? getUserId(state);
  if (!userId) {
    console.log("Can't edit user, no userId: ", JSON.stringify(changeObject));
    return;
  }
  try {
    await updateDoc(doc(db, "users", userId), changeObject);
  } catch (error) {
    console.log("Error editing user", {
      error: error,
      changeObject: changeObject,
      userId: userId,
    });
  }
};
