import { useEffect, useState } from "react";
import { StyleSheet } from "react-native";
import { TextField } from "../../../core/components/textInput/TextField";

import { useMainStore } from "../../../store/mainStore";
import {
  getRegistrationFlagValue,
  RegistrationFlag,
} from "../../../store/registrationSlice";
import { RegistrationScreensWrapper } from "../components/RegistrationScreensWrapper";
import { ScreenNames } from "../utils/handleSubmitScreen";

export const RegistrationNameScreen = () => {
  const zustandName = useMainStore((state) =>
    getRegistrationFlagValue(state, "name")
  );
  const [name, setName] = useState(zustandName);
  const [nameError, setNameError] = useState(false);
  const [nextButtonDisabled, setNextButtonDisabled] = useState(true);

  const errorMessage = "Please enter your name.";

  const handleNext = () => {
    if (name.length < 1) {
      setNameError(true);
    } else {
      setNameError(false);
    }
    return {
      screenName: ScreenNames.name,
      modifiedRegistrationFlag: "name" as RegistrationFlag,
      flagValue: name,
    };
  };

  useEffect(() => {
    if (name.length > 0) {
      setNextButtonDisabled(false);
    } else {
      setNextButtonDisabled(true);
    }
  }, [name]);

  return (
    <RegistrationScreensWrapper
      headline="What is your name?"
      handleNext={handleNext}
      nextButtonDisabled={nextButtonDisabled}
    >
      <TextField
        autoFocus
        placeholder="John Doe"
        value={name}
        onChangeText={setName}
        errorMessage={nameError ? errorMessage : undefined}
      />
    </RegistrationScreensWrapper>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    fontSize: 24,
  },
});
