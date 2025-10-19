import React, { ReactNode } from "react";
import { StyleSheet, Text, View } from "react-native";
import { MainButton } from "../../../core/components/buttons/MainButton";
import Header from "../../../core/components/Header";
import { ViewContainer } from "../../../core/components/ViewContainer";
import { useButtonAboveKeyboard } from "../../../core/utils/useButtonAboveKeyboard";
import { useAuthenticationNavigation } from "../../../navigation/utils/useHandleNavigation";
import { useMainStore } from "../../../store/mainStore";
import { RegistrationFlag } from "../../../store/registrationSlice";
import { colors } from "../../../styles/colors";
import { textStyles } from "../../../styles/textStyles";
import { handleSubmitScreen, ScreenNames } from "../utils/handleSubmitScreen";

type RegistrationScreenWrapperProps = {
  handleNext: () => {
    screenName: ScreenNames;
    modifiedRegistrationFlag: RegistrationFlag;
    flagValue: any;
  };
  headline?: string;
  children?: ReactNode;
  loading?: boolean;
  nextButtonDisabled?: boolean;
};

type Props = RegistrationScreenWrapperProps;

export const RegistrationScreensWrapper = (props: Props) => {
  const navigation = useAuthenticationNavigation();
  const buttonBottom = useButtonAboveKeyboard();
  const setRegistrationData = useMainStore(
    (state) => state.setRegistrationData
  );
  const setRegistrationFlag = useMainStore(
    (state) => state.setRegistrationFlag
  );
  const setRegistrationCompleted = useMainStore(
    (state) => state.setRegistrationCompleted
  );

  const handleNext = () => {
    const { screenName, modifiedRegistrationFlag, flagValue } =
      props.handleNext();
    setRegistrationFlag(modifiedRegistrationFlag, true);
    setRegistrationData(modifiedRegistrationFlag, flagValue);
    handleSubmitScreen(screenName, navigation);
    if (screenName === ScreenNames.phoneNumber) {
      setRegistrationCompleted(true);
    }
  };

  return (
    <ViewContainer>
      <Header
        firstButtonLeft={{
          iconName: "Back",
          primaryColor: colors.dark,
          onClick: () => {
            navigation.goBack();
          },
        }}
      />
      <ViewContainer style={styles.container}>
        {props.headline && (
          <Text style={[textStyles.h2, styles.text]}>{props.headline}</Text>
        )}
        <View style={styles.childrenContainer}>{props.children}</View>
      </ViewContainer>
      <MainButton
        title={"Next"}
        containerStyle={[styles.nextButton, { bottom: buttonBottom }]}
        onPress={handleNext}
        disabled={props.nextButtonDisabled}
      />
    </ViewContainer>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: 110,
    marginHorizontal: 20,
    justifyContent: "flex-start",
    alignItems: "flex-start",
  },
  text: {
    color: colors.primary,
  },
  nextButton: {
    position: "absolute",
    bottom: 20,
    right: 20,
  },
  childrenContainer: {
    width: "100%",
    marginTop: 40,
  },
});
