import { useNavigation } from "@react-navigation/native";
import {
  NativeStackNavigationProp,
  NativeStackScreenProps,
} from "@react-navigation/native-stack";
import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { MainButton } from "../../core/components/buttons/MainButton";
import Header from "../../core/components/Header";
import { useButtonAboveKeyboard } from "../../core/utils/useButtonAboveKeyboard";
import { MainStackParams } from "../../navigation/MainStack";
import { useMainStore } from "../../store/mainStore";
import { getUser } from "../../store/userSlice";
import { useStyles } from "../../styles/theme";
import {
  addUserSearchParams,
  editUserSearchParams,
} from "../authentication/utils/addUserSearchParams";
import { InfoKey } from "./components/EditUserInformation";
import { UserSingleInfoValueSetter } from "./components/UserSingleInfoValueSetter";
import { editUserInfo } from "./utils/editUserInfo";

export type EditUserSingleInfoScreenParams = {
  userId?: string;
  key: InfoKey;
  value?: string;
};

type Props = NativeStackScreenProps<
  MainStackParams,
  "EditUserSingleInfoScreen"
>;

export const EditUserSingleInfoScreen = (props: Props) => {
  const navigation =
    useNavigation<NativeStackNavigationProp<MainStackParams>>();

  const theme = useStyles();

  const buttonBottom = useButtonAboveKeyboard();

  const key = props.route.params.key;
  const initialValue = props.route.params.value;
  const userId = props.route.params.userId;

  const [value, setValue] = useState(initialValue || "");

  const handleEditUserInfo = async () => {
    await editUserInfo(userId, key, value);
    if (key in ["location", "profession"]) {
      await editUserSearchParams({ ["userInfos." + key]: value }, userId); // Update search params as well
    }
    if (key in ["username", "name"]) {
      const state = useMainStore.getState();
      const currentUser = getUser(state);
      if (!currentUser) {
        console.error("No current user found for updating search params");
        return;
      }
      await addUserSearchParams(currentUser);
    }
    navigation.goBack();
  };

  const mainButtonDisabled = !value || !userId || value === initialValue;

  return (
    <>
      <View
        style={[
          styles.container,
          {
            backgroundColor: theme.colors.background,
          },
        ]}
      >
        <Text style={[theme.fontStyles.h4, { color: theme.colors.medium }]}>
          {key.charAt(0).toUpperCase() + key.slice(1)}
        </Text>
        <UserSingleInfoValueSetter
          infoKey={key}
          value={value}
          onChange={(newValue: string) => setValue(newValue)}
        />
      </View>
      <Header
        title={"edit " + key.charAt(0).toUpperCase() + key.slice(1)}
        titleShown
        firstButtonLeft={{
          iconName: "Back",
          onClick: () => navigation.goBack(),
        }}
      />
      <View style={[styles.buttonsContainer, { bottom: buttonBottom }]}>
        <MainButton
          title="Save"
          onPress={handleEditUserInfo}
          disabled={mainButtonDisabled}
        />
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingTop: 140,
    justifyContent: "flex-start",
    alignItems: "flex-start",
    width: "100%",
    height: "100%",
    paddingHorizontal: 20,
    gap: 20,
  },
  profileImageEditButton: {
    borderRadius: 100,
  },
  verticalContainer: {
    flexDirection: "column",
    alignItems: "center",
    alignSelf: "center",
    justifyContent: "center",
  },
  editIcon: {
    position: "absolute",
    bottom: 0,
    right: 0,
  },
  buttonsContainer: {
    padding: 20,
    paddingVertical: 30,
    position: "absolute",
    right: 0,
  },
});
