import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { collection, onSnapshot, query, where } from "firebase/firestore";
import { useEffect, useState } from "react";
import { db } from "../../../firebase";
import { MainStackParams } from "../../../navigation/MainStack";
import { UsersSearchParams } from "../../../types/UsersSearchParamsType";

export const useHandleSearchUsers = () => {
  const [searchText, setSearchText] = useState<string>("");
  const [searchResults, setSearchResults] = useState<UsersSearchParams[]>([]);

  const navigation =
    useNavigation<NativeStackNavigationProp<MainStackParams>>();

  const handleResultPress = (id: string) => {
    navigation.navigate("UsersScreen", { userId: id });
  };
  useEffect(() => {
    const sub = onSnapshot(
      query(
        collection(db, "searchParameters"),
        where("namesSearchArray", "array-contains", searchText)
      ),
      (snapshot) => {
        const usersSearchParams = snapshot.docs.map((doc) => ({
          ...doc.data(),
        })) as UsersSearchParams[];
        setSearchResults(usersSearchParams);
      }
    );

    return () => sub();
  }, [searchText]);

  return {
    searchResults: searchResults.map((result) => ({
      id: result.userId,
      type: result.type,
      title: result.userInfos.username,
      subtitle: result.userInfos.name,
      avatarUrl: result.userInfos.profilePictureUrl,
    })),
    searchText,
    setSearchText,
    handleResultPress,
  };
};
