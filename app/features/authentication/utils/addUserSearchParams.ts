import { doc, setDoc, updateDoc } from "firebase/firestore";
import { DeepPaths } from "../../../connect/utils";
import { addValueIfExists } from "../../../core/utils/addValueIfExists";
import { db } from "../../../firebase";
import { useMainStore } from "../../../store/mainStore";
import { getUserId } from "../../../store/userSlice";
import { UsersSearchParams } from "../../../types/UsersSearchParamsType";
import { User } from "../../../types/UserType";
import { convertValuesToSearchParamsArray } from "./convertValuesToSearchParamsArray";

export const addUserSearchParams = async (user: User) => {
  const searchParamsArray = convertValuesToSearchParamsArray([
    user.username ?? "",
    user.personalInfo.name ?? "",
  ]);
  const userSearchParams: UsersSearchParams = {
    userId: user.id,
    userInfos: {
      username: user.username,
      name: user.personalInfo?.name,
      location: user.personalInfo?.location,
      profession: user.personalInfo?.profession ?? "",
      ...addValueIfExists(
        "profilePictureUrl",
        user.profileDetails?.profilePictureUrl
      ),
    },
    namesSearchArray: searchParamsArray,
    type: "user",
  };
  await setDoc(doc(db, "usersSearchParams", user.id), userSearchParams);
  console.log("User search params for " + user.id + " added/updated");
};

export const editUserSearchParams = async (
  changeObject: Partial<{ [K in DeepPaths<UsersSearchParams>]: any }>,
  userId?: string
) => {
  const state = useMainStore.getState();
  const currentUserId = getUserId(state);
  const id = userId || currentUserId;
  await updateDoc(doc(db, "usersSearchParams/" + id), changeObject);
  console.log("User search params for " + id + " updated");
};
