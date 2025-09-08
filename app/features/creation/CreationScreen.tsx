import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { MainButton } from "../../core/components/buttons/MainButton";
import Header from "../../core/components/Header";
import { hexWithOpacity } from "../../core/utils/helpers";
import { MainStackParams } from "../../navigation/MainStack";
import { colors } from "../../styles/colors";
import { sharedStyles } from "../../styles/sharedStyles";
import { useStyles } from "../../styles/theme";
import { ActivityType } from "../../types/ActivityType";

export const CreationScreen = () => {
  const navigation =
    useNavigation<NativeStackNavigationProp<MainStackParams>>();

  const [currentTab, setCurrentTab] = useState<ActivityType>();

  const selectNewTab = (value: ActivityType) => {
    setCurrentTab(value);
    navigateToTab(value);
  };

  const navigateToTab = (value: ActivityType) => {
    navigation.navigate("CreateNewActivityScreen", {
      type: value,
    });
  };

  const theme = useStyles();

  return (
    <>
      <Header
        firstButtonLeft={{
          iconName: "Back",
          onClick: () => navigation.goBack(),
        }}
        titleColor={colors.primary}
        headerTransparent
      />
      <View style={[styles.container, sharedStyles.gap20]}>
        <View style={sharedStyles.gap10}>
          <Text
            style={{
              ...theme.fontStyles.h3,
              color: hexWithOpacity(theme.colors.medium, 0.7),
            }}
          >
            Add New Activity
          </Text>
          <Text
            style={{
              ...theme.fontStyles.body,
              color: hexWithOpacity(theme.colors.medium, 0.5),
            }}
          >
            You can add a new activity to your profile, the activity will be
            visible to your followers. Proceed by selecting the type of activity
            you want to create, then fill in the details.
          </Text>
        </View>
        <MainButton
          title="Create a Trip"
          onPress={() =>
            navigation.navigate("CreateNewActivityScreen", {
              type: "trip",
            })
          }
        />
        <MainButton
          title="Create a Service"
          onPress={() =>
            navigation.navigate("CreateNewActivityScreen", {
              type: "service",
            })
          }
        />
        <MainButton
          title="Create a Post"
          onPress={() =>
            navigation.navigate("CreateNewActivityScreen", {
              type: "post",
            })
          }
        />
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingTop: 120,
    paddingHorizontal: 20,
  },
  contentContainer: {
    flex: 1,
  },
  tabs: {},
});
