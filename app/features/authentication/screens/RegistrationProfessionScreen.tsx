import { useEffect, useState } from "react";
import { TextField } from "../../../core/components/textInput/TextField";

import { useMainStore } from "../../../store/mainStore";
import {
  getRegistrationFlagValue,
  RegistrationFlag,
} from "../../../store/registrationSlice";
import { RegistrationScreensWrapper } from "../components/RegistrationScreensWrapper";
import { ScreenNames } from "../utils/handleSubmitScreen";

export const RegistrationProfessionScreen = () => {
  const zustandValue = useMainStore((state) =>
    getRegistrationFlagValue(state, "profession")
  );
  const [profession, setProfession] = useState(zustandValue);
  const [professionError, setProfessionError] = useState(false);
  const [nextButtonDisabled, setNextButtonDisabled] = useState(true);

  const errorMessage = "Please enter your profession.";

  const handleNext = () => {
    if (profession.length < 1) {
      setProfessionError(true);
    } else {
      setProfessionError(false);
    }
    return {
      screenName: ScreenNames.profession,
      modifiedRegistrationFlag: "profession" as RegistrationFlag,
      flagValue: profession,
    };
  };

  useEffect(() => {
    if (profession.length > 0) {
      setNextButtonDisabled(false);
    } else {
      setNextButtonDisabled(true);
    }
  }, [profession]);

  return (
    <RegistrationScreensWrapper
      headline="What is your profession?"
      handleNext={handleNext}
      nextButtonDisabled={nextButtonDisabled}
    >
      <TextField
        autoFocus
        placeholder="e.g. Musician, Photographer"
        value={profession}
        onChangeText={setProfession}
        errorMessage={professionError ? errorMessage : undefined}
      />
    </RegistrationScreensWrapper>
  );
};
