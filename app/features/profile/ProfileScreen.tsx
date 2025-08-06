import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { StyleSheet } from "react-native";
import { ScrollView } from "react-native-gesture-handler";
import { Tabs } from "../../core/components/Tabs";
import { SVGName } from "../../core/components/ThemeSVG";
import { TabNavigatorParams } from "../../navigation/TabNavigator";
import { useStyles } from "../../styles/theme";
import { ProfileScreenHeader } from "./components/ProfileScreenHeader";
import { useHandleGetUserInfo } from "./utils/useHandleGetUserInfo";

export type ProfileScreenParams = {
  userId?: string;
};

type Props = NativeStackScreenProps<TabNavigatorParams, "ProfileScreen">;

export const ProfileScreen = (props: Props) => {
  const userId = props.route.params?.userId;
  const user = useHandleGetUserInfo(userId);
  const theme = useStyles();
  const tabs: {
    name: string;
    iconName: SVGName;
  }[] = [
    {
      name: "Feed",
      iconName: "Feed",
    },
    {
      name: "Gigs",
      iconName: "Schedule",
    },
  ];

  if (!user) {
    return null;
  }
  return (
    <ScrollView
      style={{ backgroundColor: theme.colors.background }}
      contentContainerStyle={[
        styles.container,
        { backgroundColor: theme.colors.background },
      ]}
    >
      <ProfileScreenHeader user={user} />
      <Tabs tabs={tabs} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "flex-start",
    alignItems: "center",
    paddingTop: 60,
  },
});
