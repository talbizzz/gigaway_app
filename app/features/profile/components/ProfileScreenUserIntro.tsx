import { StyleSheet, Text, View } from "react-native";
import { hexWithOpacity } from "../../../core/utils/helpers";
import { useStyles } from "../../../styles/theme";
import { User } from "../../../types/UserType";

type Props = {
  user: User;
};

export const ProfileScreenUserIntro = (props: Props) => {
  const { user } = props;
  const userFullName = user.personalInfo?.name;
  const profession = user.personalInfo?.profession;
  const location = user.personalInfo?.location;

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
