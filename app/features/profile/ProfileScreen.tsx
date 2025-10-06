import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useState } from "react";
import { ScrollView, StyleSheet } from "react-native";
import { Tabs } from "../../core/components/Tabs";
import { SVGName } from "../../core/components/ThemeSVG";
import { TabNavigatorParams } from "../../navigation/TabNavigator";
import { useStyles } from "../../styles/theme";
import { ActivityType } from "../../types/ActivityType";
import { ActivitiesFeed } from "./components/ActivitiesFeed";
import { ProfileScreenHeader } from "./components/ProfileScreenHeader";
import { useHandleGetUserActivities } from "./utils/useHandleGetUserActivities";
import { useHandleGetUserInfo } from "./utils/useHandleGetUserInfo";

export type ProfileScreenParams = {
  userId?: string;
};

type Props = NativeStackScreenProps<TabNavigatorParams, "ProfileScreen">;

const tabs: {
  name: string;
  iconName: SVGName;
}[] = [
  {
    name: "Post",
    iconName: "Post",
  },
  {
    name: "Gig",
    iconName: "Schedule",
  },
  {
    name: "Trip",
    iconName: "Trip",
  },
  {
    name: "Service",
    iconName: "Service",
  },
];

export const ProfileScreen = (props: Props) => {
  const userId = props.route.params?.userId;
  const user = useHandleGetUserInfo(userId);
  const theme = useStyles();
  const { activitiesByType, loading } = useHandleGetUserActivities(
    user?.linkedIds?.activityIds
  );

  const [activeTabIndex, setActiveTabIndex] = useState(0);
  const activeTab = tabs[activeTabIndex];

  if (!user) {
    return null;
  }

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
      <ActivitiesFeed
        activities={
          activitiesByType[activeTab?.name?.toLowerCase() as ActivityType]
        }
        iconName={activeTab.iconName}
        title={activeTab.name}
      />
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
