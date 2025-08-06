import { StyleSheet, View } from "react-native";
import { hexWithOpacity } from "../../../core/utils/helpers";
import { sharedStyles } from "../../../styles/sharedStyles";
import { useStyles } from "../../../styles/theme";
import { User } from "../../../types/UserType";
import { ProfilePicturePreview } from "./ProfilePicturePreview";
import { ProfileScreenActionButton } from "./ProfileScreenActionButton";
import { ProfileScreenUserAvailability } from "./ProfileScreenUserAvailability";
import { ProfileScreenUserBio } from "./ProfileScreenUserBio";
import { ProfileScreenUserIntro } from "./ProfileScreenUserIntro";
import { ProfileScreenUserStats } from "./ProfileScreenUserStats";

type Props = {
  user: User;
};

export const ProfileScreenHeader = (props: Props) => {
  const { user } = props;
  const theme = useStyles();
  return (
    <View style={[styles.container]}>
      <View style={[styles.horizontalContainer]}>
        <ProfilePicturePreview
          profilePictureUrl={user.profileDetails?.profilePictureUrl}
        />
        <ProfileScreenUserIntro
          userFullName={
            user.personalInfo.name + " " + user.personalInfo.familyName
          }
          profession={user.personalInfo.profession}
          location={user.personalInfo.location}
        />
      </View>
      <View
        style={[
          sharedStyles.dividerView,
          { backgroundColor: hexWithOpacity(theme.colors.medium, 0.1) },
        ]}
      />
      <ProfileScreenUserStats
        postsIds={user.linkedIds?.postIds}
        followersIds={user.linkedIds?.followersIds}
        followingIds={user.linkedIds?.folowingIds}
      />
      <ProfileScreenUserBio bio={user.profileDetails?.bio} />
      <ProfileScreenUserAvailability
        userAvailabilityFlags={user.availabilityFlags}
      />
      <ProfileScreenActionButton />
      <View
        style={[
          sharedStyles.dividerView,
          {
            backgroundColor: hexWithOpacity(theme.colors.medium, 0.1),
            marginBottom: 0,
          },
        ]}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  horizontalContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    gap: 20,
    width: "100%",
  },
  container: {
    paddingTop: 20,
  },
  bioContainer: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    marginTop: 10,
    backgroundColor: "transparent",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
  },
});
