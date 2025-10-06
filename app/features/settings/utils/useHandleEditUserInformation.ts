import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { MainStackParams } from "../../../navigation/MainStack";
import { User } from "../../../types/UserType";
import { InfoKey } from "../components/EditUserInformation";

export const useHandleEditUserInformation = (user: User) => {
  const navigation =
    useNavigation<NativeStackNavigationProp<MainStackParams>>();

  const infos = {
    username: user.username,
    name: user.personalInfo.name,
    email: user.personalInfo.email,
    profession: user.personalInfo.profession,
    phoneNumber: user.personalInfo.phoneNumber,
    birthday: user.personalInfo.birthday,
    location:
      user.personalInfo.location?.city +
      ", " +
      user.personalInfo.location?.country,
    website: user.profileDetails?.websiteUrl,
    bio: user.profileDetails?.bio,
  } as Record<InfoKey, string | undefined>;

  const handleEditInfo = (key: InfoKey, value: string | undefined) => {
    navigation.navigate("EditUserSingleInfoScreen", {
      userId: user.id,
      key,
      value,
    });
  };

  return { infos, handleEditInfo };
};
