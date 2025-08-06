import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import Header from "../../core/components/Header";
import { SegmentedPicker } from "../../core/components/pickers/SegmentedPicker";
import { hexWithOpacity } from "../../core/utils/helpers";
import { MainStackParams } from "../../navigation/MainStack";
import { colors } from "../../styles/colors";
import { sharedStyles } from "../../styles/sharedStyles";
import { textStyles } from "../../styles/textStyles";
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
        <Text
          style={{
            ...textStyles.body,
            color: hexWithOpacity(colors.medium, 0.7),
          }}
        >
          Activity Type
        </Text>
        <SegmentedPicker
          options={[
            { label: "Create Trip", value: "trip" },
            { label: "Create Post", value: "post" },
            { label: "Create Service", value: "service" },
          ]}
          selectedValue={currentTab}
          onValueChange={selectNewTab}
          style={styles.tabs}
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
