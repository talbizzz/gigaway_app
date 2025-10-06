import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { StyleSheet, View } from "react-native";
import { MainButton } from "../../../core/components/buttons/MainButton";
import { hexWithOpacity } from "../../../core/utils/helpers";
import { MainStackParams } from "../../../navigation/MainStack";
import { useStyles } from "../../../styles/theme";

export type Props = {
  userId?: string;
};

export const ProfileScreenActionButton = (props: Props) => {
  const userId = props.userId;
  const theme = useStyles();

  const navigation =
    useNavigation<NativeStackNavigationProp<MainStackParams>>();

  return (
    <View style={styles.container}>
      {!userId ? (
        <>
          <MainButton
            title="Edit Profile"
            onPress={() => {
              navigation.navigate("ProfileSettingsScreen");
            }}
            backgroundColor={theme.colors.primary}
            textColor={theme.colors.white}
            containerStyle={{ flex: 1 }}
          />
          <MainButton
            title="Settings"
            onPress={() => {
              // Handle edit profile action
            }}
            backgroundColor={hexWithOpacity(theme.colors.dark, 0.3)}
            textColor={theme.colors.white}
            containerStyle={{ flex: 1 }}
          />
        </>
      ) : (
        <>
          <MainButton
            title="Follow"
            onPress={() => {
              // Handle follow action
            }}
          />
          <MainButton
            title="Send Message"
            onPress={() => {
              // Handle follow action
            }}
          />
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 20,
    marginTop: 20,
  },
});
