import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { ScrollView } from "react-native-gesture-handler";
import { AddNewMediaComponent } from "../../../core/components/AddNewMediaComponent";
import { MainButton } from "../../../core/components/buttons/MainButton";
import { DateInput } from "../../../core/components/pickers/DateInput";
import { SegmentedPicker } from "../../../core/components/pickers/SegmentedPicker";
import { CountryCitySelectorDropDown } from "../../../core/components/textInput/CountryCitySelectorDropDown";
import { TextField } from "../../../core/components/textInput/TextField";
import { MainStackParams } from "../../../navigation/MainStack";
import { sharedStyles } from "../../../styles/sharedStyles";
import { textStyles } from "../../../styles/textStyles";
import { Trip } from "../../../types/activities/TripType";
import { Location } from "../../../types/UserType";
import { uploadNewTrip } from "../utils/uploadNewTrip";
import { useHandleCreateNewTrip } from "../utils/useHandleCreateNewTrip";

export const CreateNewTripForm = () => {
  const navigation =
    useNavigation<NativeStackNavigationProp<MainStackParams>>();
  const [loading, setLoading] = useState(false);

  const {
    tripTitle,
    tripDescription,
    startDate,
    endDate,
    city,
    country,
    purpose,
    handleFieldChange,
    setMedias,
    medias,
  } = useHandleCreateNewTrip();

  const newTrip: Trip = {
    title: tripTitle,
    description: tripDescription,
    startDate,
    endDate,
    location: { city, country },
    purpose,
    medias,
  };

  const handleUploadNewTrip = async () => {
    console.log("Uploading new trip:", newTrip);
    setLoading(true);
    try {
      await uploadNewTrip(newTrip);
    } catch (error) {
      console.error("Error uploading new trip:", error);
      throw new Error(`Failed to upload new trip: ${error}`);
    }
    setLoading(false);
    navigation.popToTop();
  };

  const submitButtonDisabled = !tripTitle || !tripDescription || !city;

  return (
    <>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
      >
        <TextField
          label="Title*"
          placeholder="Enter a title"
          value={tripTitle}
          onChangeText={(text) => handleFieldChange("title", text)}
        />
        <TextField
          label="Description*"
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
            maximumDate={new Date()}
          />
          <DateInput
            label="End Date"
            placeholder="Select start date"
            value={endDate}
            onDateChange={(date: string): void => {
              handleFieldChange("endDate", date);
            }}
            style={sharedStyles.flex1}
            minimumDate={startDate ? new Date(startDate) : undefined}
            maximumDate={new Date()}
          />
        </View>
        <CountryCitySelectorDropDown
          onSelectionChange={(option) => {
            handleFieldChange("location", option as Location);
          }}
          selectedValue={city}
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
        <AddNewMediaComponent
          medias={medias}
          setMedias={setMedias}
          placeholder="Add photos and videos of your trip"
        />
      </ScrollView>
      <MainButton
        title="Create Trip"
        loading={loading}
        onPress={handleUploadNewTrip}
        containerStyle={styles.submitButton}
        disabled={submitButtonDisabled}
      />
    </>
  );
};

const styles = StyleSheet.create({
  contentContainer: {
    display: "flex",
    flexDirection: "column",
    gap: 20,
    paddingBottom: 200,
  },
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 140,
  },
  purposePickerContainer: {
    width: "100%",
    gap: 10,
  },
  submitButton: {
    position: "absolute",
    bottom: 20,
    left: 20,
    right: 20,
    zIndex: 1,
    alignItems: "flex-end",
  },
});
