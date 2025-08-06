import { City } from "country-state-city";
import { StyleSheet, Text, View } from "react-native";
import { AddNewMediaComponent } from "../../../core/components/AddNewMediaComponent";
import { DateInput } from "../../../core/components/pickers/DateInput";
import { SegmentedPicker } from "../../../core/components/pickers/SegmentedPicker";
import { DropdownInput } from "../../../core/components/textInput/DropdownInput";
import { TextField } from "../../../core/components/textInput/TextField";
import { sharedStyles } from "../../../styles/sharedStyles";
import { textStyles } from "../../../styles/textStyles";
import { useHandleCreateNewTrip } from "../utils/useHandleCreateNewTrip";

const allCities = City.getCitiesOfCountry("DE")
  ?.map((c) => c.name)
  .sort((a, b) => a.localeCompare(b));

export const CreateNewTripForm = () => {
  const {
    tripTitle,
    tripDescription,
    startDate,
    endDate,
    city,
    purpose,
    handleFieldChange,
  } = useHandleCreateNewTrip();

  return (
    <View style={styles.contentContainer}>
      <TextField
        label="Title"
        placeholder="Enter a title"
        value={tripTitle}
        onChangeText={(text) => handleFieldChange("title", text)}
      />
      <TextField
        label="Description"
        placeholder="Enter activity description"
        multiline
        numberOfLines={1}
        value={tripDescription}
        onChangeText={(text) => handleFieldChange("description", text)}
      />
      <View style={sharedStyles.horizontalView}>
        <DateInput
          label="Start Date"
          placeholder="Select start date"
          value={startDate}
          onDateChange={(date: string): void => {
            handleFieldChange("startDate", date);
          }}
          style={sharedStyles.flex1}
        />
        <DateInput
          label="End Date"
          placeholder="Select start date"
          value={endDate}
          onDateChange={(date: string): void => {
            handleFieldChange("endDate", date);
          }}
          style={sharedStyles.flex1}
        />
      </View>
      <DropdownInput
        label="City"
        placeholder="Select a city"
        optionsList={allCities?.map((city) => ({
          label: city,
          value: city,
        }))}
        onSelectionChange={(option) => {
          handleFieldChange("city", option?.value || "");
        }}
        selectedValue={city}
        style={sharedStyles.flex1}
      />
      <View style={[styles.purposePickerContainer]}>
        <Text style={[textStyles.mini]}>Purpose of the Trip</Text>
        <SegmentedPicker
          options={[
            { label: "Professional", value: "professional" },
            { label: "Personal", value: "personal" },
          ]}
          selectedValue={purpose}
          onValueChange={(value) => handleFieldChange("purpose", value)}
          style={sharedStyles.flex1}
        />
      </View>
      <AddNewMediaComponent placeholder="Add photos and videos of your trip" />
    </View>
  );
};

const styles = StyleSheet.create({
  contentContainer: {
    display: "flex",
    flexDirection: "column",
    gap: 20,
  },
  purposePickerContainer: {
    width: "100%",
    gap: 10,
  },
});
