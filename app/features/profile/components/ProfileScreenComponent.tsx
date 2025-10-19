import { useState } from "react";
import { ScrollView, StyleSheet } from "react-native";
import { Tabs } from "../../../core/components/Tabs";
import { SVGName } from "../../../core/components/ThemeSVG";
import { useStyles } from "../../../styles/theme";
import { ActivityType } from "../../../types/ActivityType";
import { useHandleGetUserActivities } from "../utils/useHandleGetUserActivities";
import { useHandleGetUserInfo } from "../utils/useHandleGetUserInfo";
import { ActivitiesFeed } from "./ActivitiesFeed";
import { ProfileScreenHeader } from "./ProfileScreenHeader";

export type Props = {
  userId?: string;
};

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

export const ProfileScreenComponent = (props: Props) => {
  const userId = props.userId;
  const isOwnerProfile = !userId;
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
      <ProfileScreenHeader user={user} isOwnProfile={isOwnerProfile} />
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
