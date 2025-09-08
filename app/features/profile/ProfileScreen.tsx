import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useState } from "react";
import { StyleSheet, Text } from "react-native";
import { ScrollView } from "react-native-gesture-handler";
import { Tabs } from "../../core/components/Tabs";
import { SVGName } from "../../core/components/ThemeSVG";
import { TabNavigatorParams } from "../../navigation/TabNavigator";
import { useStyles } from "../../styles/theme";
import { ProfileScreenHeader } from "./components/ProfileScreenHeader";
import { UserPersonalFeed } from "./components/UserPersonalFeed";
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
  const [activeTabIndex, setActiveTabIndex] = useState(0);
  const activeTab = tabs[activeTabIndex];

  if (!user) {
    return null;
  }

  const renderTabContent = () => {
    switch (activeTab.name) {
      case "Feed":
        return <UserPersonalFeed />;
      case "Gigs":
        return (
          <Text style={theme.fontStyles.body}>
            Gigs content for {user.personalInfo.name}
          </Text>
        );
      default:
        return <Text style={theme.fontStyles.body}>No content available</Text>;
    }
  };
  return (
    <ScrollView
      style={{ backgroundColor: theme.colors.background }}
      contentContainerStyle={[
        styles.container,
        {
          backgroundColor: theme.colors.background,
        },
      ]}
    >
      <ProfileScreenHeader user={user} />
      <Tabs tabs={tabs} onTabChange={setActiveTabIndex} />
      {renderTabContent()}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: "flex-start",
    alignItems: "center",
    paddingTop: 60,
    paddingBottom: 200,
  },
});
