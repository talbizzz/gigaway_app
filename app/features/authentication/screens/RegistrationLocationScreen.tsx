import { useState } from "react";
import { StyleSheet } from "react-native";

import { CountryCitySelectorDropDown } from "../../../core/components/textInput/CountryCitySelectorDropDown";
import { useMainStore } from "../../../store/mainStore";
import {
  getRegistrationFlagValue,
  RegistrationFlag,
} from "../../../store/registrationSlice";
import { Location } from "../../../types/UserType";
import { RegistrationScreensWrapper } from "../components/RegistrationScreensWrapper";
import { ScreenNames } from "../utils/handleSubmitScreen";

export const RegistrationLocationScreen = () => {
  const zustandValue = useMainStore((state) =>
    getRegistrationFlagValue(state, "location")
  );
  const [location, setLocation] = useState<Location | undefined>(zustandValue);

  const errorMessage = "Please enter your name.";

  console.log("rendering location screen with location:", location);

  const handleNext = () => {
    console.log("navigating to next screen with location:", location);
    return {
      screenName: ScreenNames.location,
      modifiedRegistrationFlag: "location" as RegistrationFlag,
      flagValue: location,
    };
  };

  const nextButtonDisabled = !!!location;

  return (
    <RegistrationScreensWrapper
      headline="What is your main Location?"
      handleNext={handleNext}
      nextButtonDisabled={nextButtonDisabled}
    >
      <CountryCitySelectorDropDown
        onSelectionChange={setLocation}
        selectedValue={location}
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
