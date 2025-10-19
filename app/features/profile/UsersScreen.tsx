import { useNavigation } from "@react-navigation/native";
import {
  NativeStackNavigationProp,
  NativeStackScreenProps,
} from "@react-navigation/native-stack";
import { StyleSheet, View } from "react-native";
import Header from "../../core/components/Header";
import { MainStackParams } from "../../navigation/MainStack";
import { ProfileScreenComponent } from "./components/ProfileScreenComponent";

export type UsersScreenParams = {
  userId?: string;
};

type Props = NativeStackScreenProps<MainStackParams, "UsersScreen">;

export const UsersScreen = (props: Props) => {
  const { userId } = props.route.params;

  const navigation =
    useNavigation<NativeStackNavigationProp<MainStackParams>>();

  const goBack = () => {
    navigation.goBack();
  };

  return (
    <>
      <Header
        firstButtonLeft={{
          iconName: "Back",
          onClick: goBack,
        }}
      />
      <View style={styles.contentContainer}>
        <ProfileScreenComponent userId={userId} />
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  contentContainer: {
    paddingTop: 40,
  },
});
