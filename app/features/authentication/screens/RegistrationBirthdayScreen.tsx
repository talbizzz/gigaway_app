import DateTimePicker from "@react-native-community/datetimepicker";
import { useState } from "react";
import {
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useMainStore } from "../../../store/mainStore";
import {
  getRegistrationFlagValue,
  RegistrationFlag,
} from "../../../store/registrationSlice";
import { colors } from "../../../styles/colors";
import { textStyles } from "../../../styles/textStyles";
import { useStyles } from "../../../styles/theme";
import { RegistrationScreensWrapper } from "../components/RegistrationScreensWrapper";
import { ScreenNames } from "../utils/handleSubmitScreen";

export const RegistrationBirthdayScreen = () => {
  const zustandValue = useMainStore((state) =>
    getRegistrationFlagValue(state, "birthday")
  );
  const [date, setDate] = useState<string>(zustandValue);
  const [showPicker, setShowPicker] = useState(false);
  const theme = useStyles();

  const handleNext = () => {
    return {
      screenName: ScreenNames.birthday,
      modifiedRegistrationFlag: "birthday" as RegistrationFlag,
      flagValue: date,
    };
  };

  const onChange = (_event: any, selectedDate?: Date) => {
    if (Platform.OS === "android") {
      setShowPicker(false);
    }

    if (selectedDate) {
      const formattedDate = selectedDate.toISOString().split("T")[0]; // "2024-06-09"
      setDate(formattedDate);
    }
  };

  const nextButtonDisabled = !!!date;

  return (
    <RegistrationScreensWrapper
      headline="When is your birthday?"
      handleNext={handleNext}
      nextButtonDisabled={nextButtonDisabled}
    >
      <View style={styles.container}>
        {(Platform.OS === "ios" || showPicker) && (
          <DateTimePicker
            value={new Date(date ?? Date.now())}
            mode="date"
            display={Platform.OS === "ios" ? "spinner" : "default"}
            onChange={onChange}
            maximumDate={new Date()}
            minimumDate={new Date(1900, 0, 1)}
            themeVariant="light"
          />
        )}
        {Platform.OS === "android" && !showPicker && (
          <TouchableOpacity
            style={[
              styles.androidDateButton,
              { borderColor: theme.colors.primary },
            ]}
            onPress={() => setShowPicker(true)}
          >
            <Text style={[textStyles.body, { color: theme.colors.primary }]}>
              {date ??
                new Date().toLocaleDateString("de-DE", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
            </Text>
          </TouchableOpacity>
        )}
      </View>
    </RegistrationScreensWrapper>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
    alignItems: "center",
  },
  datePickerContainer: {
    padding: 16,
    shadowColor: colors.black,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  text: {
    fontSize: 24,
  },
  androidDateButton: {
    padding: 16,
    backgroundColor: colors.white,
    borderRadius: 12,
    borderWidth: 2,
    minWidth: 250,
    alignItems: "center",
    shadowColor: colors.black,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  dateText: {
    fontSize: 16,
    color: colors.primary,
  },
});
