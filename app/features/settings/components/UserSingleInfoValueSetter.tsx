import { Country } from "country-state-city";
import { StyleSheet, View } from "react-native";
import { DateInput } from "../../../core/components/pickers/DateInput";
import { CountryCitySelectorDropDown } from "../../../core/components/textInput/CountryCitySelectorDropDown";
import { TextField } from "../../../core/components/textInput/TextField";
import { InfoKey } from "./EditUserInformation";

type Props = {
  infoKey: InfoKey;
  value?: string;
  onChange: (newValue: string) => void;
};

const getCountryLabel = (isoCode: string) => {
  const country = Country.getCountryByCode(isoCode);
  return country ? country.name : "";
};

export const UserSingleInfoValueSetter = ({
  infoKey,
  value,
  onChange,
}: Props) => {
  if (infoKey === "birthday") {
    return (
      <View style={styles.dateDisplayContainer}>
        <DateInput
          placeholder="Select birthday"
          value={value}
          onDateChange={onChange}
          maximumDate={new Date()}
        />
      </View>
    );
  } else if (infoKey === "location")
    return (
      <View style={styles.locationDisplayContainer}>
        <CountryCitySelectorDropDown
          selectedValue={value}
          onSelectionChange={(option) =>
            onChange(
              option ? `${option.city}, ${getCountryLabel(option.country)}` : ""
            )
          }
        />
      </View>
    );
  else {
    return (
      <TextField
        value={value}
        keyboardType={
          infoKey === "phoneNumber"
            ? "phone-pad"
            : infoKey === "email"
            ? "email-address"
            : "default"
        }
        onChangeText={onChange}
        placeholder={"Enter your " + infoKey}
        autoFocus
        multiline={infoKey === "bio"}
        textAlignVertical={infoKey === "bio" ? "top" : "center"}
      />
    );
  }
};

const styles = StyleSheet.create({
  dateDisplayContainer: {
    width: "100%",
    display: "flex",
    alignItems: "center",
  },
  locationDisplayContainer: {
    width: "100%",
    flexDirection: "column",
    alignItems: "flex-start",
  },
});
