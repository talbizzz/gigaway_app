import { StyleSheet, Text, View } from "react-native";
import { hexWithOpacity } from "../../../core/utils/helpers";
import { useStyles } from "../../../styles/theme";

type Props = {
  bio?: string;
};

export const ProfileScreenUserBio = (props: Props) => {
  const bio = props.bio;
  const theme = useStyles();

  return (
    <View style={[styles.bioContainer]}>
      <Text
        style={[
          theme.fontStyles.body,
          {
            color: hexWithOpacity(theme.colors.medium, 0.8),
          },
        ]}
      >
        {bio ??
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  bioContainer: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    marginTop: 10,
    backgroundColor: "transparent",
  },
});
