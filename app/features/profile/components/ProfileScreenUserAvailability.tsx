import { StyleSheet, Text, View } from "react-native";
import { ThemeSVG } from "../../../core/components/ThemeSVG";
import { hexWithOpacity } from "../../../core/utils/helpers";
import { useStyles } from "../../../styles/theme";
import { AvailabilityFlags } from "../../../types/UserType";

type Props = {
  userAvailabilityFlags?: AvailabilityFlags;
};

export const ProfileScreenUserAvailability = (props: Props) => {
  const userAvailabilityFlags = props.userAvailabilityFlags;
  const theme = useStyles();

  return (
    <View style={styles.container}>
      {!userAvailabilityFlags?.isAvailableForCoffee && (
        <View style={styles.availabilityFlag}>
          <ThemeSVG name="DrinkIcon" />
          <Text
            style={[
              theme.fontStyles.small,
              { color: hexWithOpacity(theme.colors.medium, 0.7) },
            ]}
          >
            open to meet up and grab a drink
          </Text>
        </View>
      )}
      {!userAvailabilityFlags?.isAvailableForAccomodationSharing && (
        <View style={styles.availabilityFlag}>
          <ThemeSVG name="HouseIcon" />
          <Text
            style={[
              theme.fontStyles.small,
              { color: hexWithOpacity(theme.colors.medium, 0.7) },
            ]}
          >
            Artist friendly stays welcome
          </Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    gap: 10,
  },
  availabilityFlag: {
    marginHorizontal: 20,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
});
