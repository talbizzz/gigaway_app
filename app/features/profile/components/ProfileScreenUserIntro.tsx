import { StyleSheet, Text, View } from "react-native";
import { hexWithOpacity } from "../../../core/utils/helpers";
import { useMainStore } from "../../../store/mainStore";
import {
  getUserFullName,
  getUserLocation,
  getUserProfession,
} from "../../../store/userSlice";
import { useStyles } from "../../../styles/theme";
import { Location } from "../../../types/UserType";

type Props = {
  userFullName?: string;
  profession?: string;
  location?: Location;
};

export const ProfileScreenUserIntro = (props: Props) => {
  const userFullName = useMainStore(getUserFullName);
  const profession = useMainStore(getUserProfession);
  const location = useMainStore(getUserLocation);

  const theme = useStyles();

  return (
    <View style={[styles.infoContainer]}>
      <Text style={[theme.fontStyles.h3, { color: theme.colors.medium }]}>
        {userFullName}
      </Text>
      <Text style={[theme.fontStyles.body, { color: theme.colors.medium }]}>
        {profession}
      </Text>
      {location && (
        <Text
          style={[
            theme.fontStyles.small,
            { color: hexWithOpacity(theme.colors.medium, 0.7) },
          ]}
        >
          {location?.city ? `📍 ${location.city}` : "📍 Location not specified"}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  infoContainer: {
    flex: 1,
    flexDirection: "column",
    alignItems: "flex-start",
    justifyContent: "center",
  },
});
