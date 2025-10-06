import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { StyleSheet, Text, View } from "react-native";
import { BottomSheetWrapper } from "../../core/components/BottomSheetWrapper";
import { MainButton } from "../../core/components/buttons/MainButton";
import { hexWithOpacity } from "../../core/utils/helpers";
import { MainStackParams } from "../../navigation/MainStack";
import { colors } from "../../styles/colors";
import { sharedStyles } from "../../styles/sharedStyles";
import { useStyles } from "../../styles/theme";

export const CreationScreen = () => {
  const navigation =
    useNavigation<NativeStackNavigationProp<MainStackParams>>();

  const theme = useStyles();

  return (
    <BottomSheetWrapper containerStyle={[styles.container, sharedStyles.gap20]}>
      <View style={[styles.contentContainer, sharedStyles.gap10]}>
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
          title="Add a Trip"
          onPress={() => {
            navigation.popToTop();
            navigation.navigate("CreateNewActivityScreen", {
              type: "trip",
            });
          }}
        />
        <MainButton
          title="Add a Service"
          onPress={() => {
            navigation.popToTop();
            navigation.navigate("CreateNewActivityScreen", {
              type: "service",
            });
          }}
        />
        <MainButton
          title="Add a Post"
          onPress={() => {
            navigation.popToTop();
            navigation.navigate("CreateNewActivityScreen", {
              type: "post",
            });
          }}
        />
        <MainButton
          title="Add a Gig"
          onPress={() => {
            navigation.popToTop();
            navigation.navigate("CreateNewActivityScreen", {
              type: "gig",
            });
          }}
        />
      </View>
    </BottomSheetWrapper>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingTop: 10,
    paddingHorizontal: 20,
  },
  contentContainer: {
    flex: 1,
  },
  tabs: {},
});
