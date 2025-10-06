import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { ScrollView, StyleSheet } from "react-native";
import Header from "../../core/components/Header";
import { MainStackParams } from "../../navigation/MainStack";
import { useMainStore } from "../../store/mainStore";
import { getUser } from "../../store/userSlice";
import { useStyles } from "../../styles/theme";
import { EditProfilePicture } from "./components/EditProfilePicture";
import { EditUserAvailability } from "./components/EditUserAvailability";
import { EditUserInformation } from "./components/EditUserInformation";

export const ProfileSettingsScreen = () => {
  const theme = useStyles();
  const user = useMainStore(getUser);

  const navigation =
    useNavigation<NativeStackNavigationProp<MainStackParams>>();

  return (
    <>
      <ScrollView
        contentContainerStyle={[
          styles.container,
          {
            backgroundColor: theme.colors.background,
          },
        ]}
      >
        <EditProfilePicture
          pictureUrl={user?.profileDetails?.profilePictureUrl}
        />
        <EditUserAvailability userAvailabilityFlags={user?.availabilityFlags} />
        <EditUserInformation user={user} />
      </ScrollView>
      <Header
        title="Profile Settings"
        titleShown
        firstButtonLeft={{
          iconName: "Back",
          onClick: () => navigation.goBack(),
        }}
      />
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingTop: 140,
    paddingBottom: 200,
    justifyContent: "flex-start",
    alignItems: "flex-start",
    width: "100%",
    gap: 20,
  },
});
