import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { AddNewMediaComponent } from "../../../core/components/AddNewMediaComponent";
import { MainButton } from "../../../core/components/buttons/MainButton";
import { DateInput } from "../../../core/components/pickers/DateInput";
import { CountryCitySelectorDropDown } from "../../../core/components/textInput/CountryCitySelectorDropDown";
import { TextField } from "../../../core/components/textInput/TextField";
import { MainStackParams } from "../../../navigation/MainStack";
import { sharedStyles } from "../../../styles/sharedStyles";
import { Gig } from "../../../types/activities/GigType";
import { uploadNewGig } from "../utils/uploadNewGig";
import { useHandleCreateNewGig } from "../utils/useHandleCreateNewGig";

export const CreateNewGigForm = () => {
  const navigation =
    useNavigation<NativeStackNavigationProp<MainStackParams>>();
  const [loading, setLoading] = useState(false);

  const {
    gigTitle,
    gigDescription,
    userRole,
    startDate,
    endDate,
    city,
    links,
    medias,
    handleFieldChange,
    handleAddLink,
    handleRemoveLink,
    setMedias,
  } = useHandleCreateNewGig();

  const newGig: Gig = {
    title: gigTitle,
    description: gigDescription,
    role: userRole,
    startDate,
    endDate,
    location: { city },
    links,
    medias,
  };

  const handleUploadNewGig = async () => {
    console.log("Uploading new gig:", newGig);
    setLoading(true);
    try {
      await uploadNewGig(newGig);
    } catch (error) {
      console.error("Error uploading new gig:", error);
      throw new Error(`Failed to upload new gig: ${error}`);
    }
    setLoading(false);
    navigation.popToTop();
  };

  const submitButtonDisabled = !gigTitle || !gigDescription || !city;

  return (
    <>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
      >
        <TextField
          label="Title*"
          placeholder="Enter a title"
          value={gigTitle}
          onChangeText={(text) => handleFieldChange("title", text)}
        />
        <TextField
          label="Description*"
          placeholder="Enter a description"
          value={gigDescription}
          onChangeText={(text) => handleFieldChange("description", text)}
          multiline
          numberOfLines={4}
        />
        <TextField
          label="Your Role"
          placeholder="What will be your role?"
          value={userRole}
          onChangeText={(text) => handleFieldChange("role", text)}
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
          />
        </View>
        <CountryCitySelectorDropDown
          onSelectionChange={(option) => {
            handleFieldChange("city", option?.value || "");
          }}
          selectedValue={city}
        />
        <AddNewMediaComponent
          medias={medias}
          setMedias={setMedias}
          placeholder="Add photos and videos to promote your gig"
        />
      </ScrollView>
      <MainButton
        title="Create Gig"
        loading={loading}
        onPress={handleUploadNewGig}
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
  submitButton: {
    position: "absolute",
    bottom: 20,
    left: 20,
    right: 20,
    zIndex: 1,
    alignItems: "flex-end",
  },
});
