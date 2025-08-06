import { NativeStackScreenProps } from "@react-navigation/native-stack";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { ScrollView } from "react-native-gesture-handler";
import { hexWithOpacity } from "../../core/utils/helpers";
import { MainStackParams } from "../../navigation/MainStack";
import { sharedStyles } from "../../styles/sharedStyles";
import { useStyles } from "../../styles/theme";
import { ActivityType } from "../../types/ActivityType";
import { CreateNewTripForm } from "./components/CreateNewTripForm";

export type CreateNewActivityScreenParams = {
  type: ActivityType;
};

type Props = NativeStackScreenProps<MainStackParams, "CreateNewActivityScreen">;

export const CreateNewActivityScreen = (props: Props) => {
  const { type } = props.route.params;
  const theme = useStyles();
  if (type !== "trip") {
    return <></>; // Handle other types or show an error
  }
  return (
    <>
      <ScrollView style={styles.container}>
        <View style={[sharedStyles.gap20, styles.contentContainer]}>
          <Text
            style={[
              theme.fontStyles.h2,
              { color: hexWithOpacity(theme.colors.medium, 0.5) },
            ]}
          >
            Create New Trip
          </Text>
          <CreateNewTripForm />
        </View>
      </ScrollView>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 100,
  },
  contentContainer: {
    paddingBottom: 200,
  },
});
