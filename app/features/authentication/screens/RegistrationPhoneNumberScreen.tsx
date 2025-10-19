import { StyleSheet, Text, View } from "react-native";
import { RegistrationScreensWrapper } from "../components/RegistrationScreensWrapper";

import { useEffect, useState } from "react";
import { CountryItem, CountryPicker } from "react-native-country-codes-picker";
import { CustomButton } from "../../../core/components/buttons/CustomButton";
import { TextField } from "../../../core/components/textInput/TextField";
import { useMainStore } from "../../../store/mainStore";
import {
  getRegistrationFlagValue,
  RegistrationFlag,
} from "../../../store/registrationSlice";
import { colors } from "../../../styles/colors";
import { useStyles } from "../../../styles/theme";
import { ScreenNames } from "../utils/handleSubmitScreen";

export const RegistrationPhoneNumberScreen = () => {
  const zustandValue = useMainStore((state) =>
    getRegistrationFlagValue(state, "phoneNumber")
  );
  const [phoneNumber, setPhoneNumber] = useState(
    zustandValue.phoneNumber || ""
  );
  const [countryCode, setCountryCode] = useState(
    zustandValue.countryCode || "+49"
  );
  const [nextButtonDisabled, setNextButtonDisabled] = useState(true);
  const [showCountryPicker, setShowCountryPicker] = useState(false);
  const theme = useStyles();

  const handleNext = () => {
    return {
      screenName: ScreenNames.phoneNumber,
      modifiedRegistrationFlag: "phoneNumber" as RegistrationFlag,
      flagValue: {
        countryCode,
        phoneNumber,
      },
    };
  };

  useEffect(() => {
    if (phoneNumber.length > 6) {
      setNextButtonDisabled(false);
    }
  }, [phoneNumber]);

  return (
    <RegistrationScreensWrapper
      headline="What is your Phone number?"
      handleNext={handleNext}
      nextButtonDisabled={nextButtonDisabled}
    >
      <View style={styles.container}>
        <CustomButton
          style={[
            styles.countryCodeContainer,
            {
              backgroundColor: theme.colors.primary,
            },
          ]}
          onPress={() => setShowCountryPicker(true)}
        >
          <Text
            style={[
              styles.countryCodeText,
              theme.fontStyles.numbers,
              {
                color: theme.colors.background,
              },
            ]}
          >
            {countryCode}
          </Text>
        </CustomButton>
        <TextField
          placeholder="1234567890"
          value={phoneNumber}
          onChangeText={setPhoneNumber}
          style={styles.textField}
          keyboardType="phone-pad"
        />
      </View>
      <CountryPicker
        onBackdropPress={() => setShowCountryPicker(false)}
        show={showCountryPicker}
        pickerButtonOnPress={(item: CountryItem) => {
          setCountryCode(item.dial_code);
          setShowCountryPicker(false);
        }}
        popularCountries={["en", "de", "fr", "es", "it", "tu"]}
        lang={"fr"}
        style={{
          modal: {
            height: "70%",
            backgroundColor: colors.background,
          },
        }}
      />
    </RegistrationScreensWrapper>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 5,
  },
  text: {
    fontSize: 24,
  },
  countryCodeContainer: {
    paddingHorizontal: 20,
    borderRadius: 5,
    alignSelf: "stretch",
    alignItems: "center",
    justifyContent: "center",
  },
  textField: {
    flex: 1,
  },
  countryCodeText: {},
});
