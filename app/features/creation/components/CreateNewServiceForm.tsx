import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { ScrollView } from "react-native-gesture-handler";
import { AddNewMediaComponent } from "../../../core/components/AddNewMediaComponent";
import { MainButton } from "../../../core/components/buttons/MainButton";
import { SegmentedPicker } from "../../../core/components/pickers/SegmentedPicker";
import { CitySelectorDropDown } from "../../../core/components/textInput/CitySelectorDropDown";
import { DropdownInput } from "../../../core/components/textInput/DropdownInput";
import { TextField } from "../../../core/components/textInput/TextField";
import { MainStackParams } from "../../../navigation/MainStack";
import { sharedStyles } from "../../../styles/sharedStyles";
import { textStyles } from "../../../styles/textStyles";
import {
  Service,
  serviceCategories,
} from "../../../types/activities/ServiceType";
import { uploadNewService } from "../utils/uploadNewService";
import { useHandleCreateNewService } from "../utils/useHandleCreateNewService";

const currencies = [
  { label: "EUR (€)", value: "EUR" },
  { label: "USD ($)", value: "USD" },
  { label: "GBP (£)", value: "GBP" },
];

type Props = {
  setSubmitButtonDisabled?: (value: boolean) => void;
};

export const CreateNewServiceForm = (props: Props) => {
  const navigation =
    useNavigation<NativeStackNavigationProp<MainStackParams>>();

  const [loading, setLoading] = useState(false);
  const {
    serviceTitle,
    serviceDescription,
    category,
    location,
    isRemote,
    price,
    currency,
    handleFieldChange,
    setMedias,
    medias,
  } = useHandleCreateNewService();

  const handleUploadNewService = async () => {
    if (
      !serviceTitle ||
      !serviceDescription ||
      !category ||
      (price && !currency) ||
      (!isRemote && !location) ||
      loading
    ) {
      return;
    }

    const newService: Service = {
      title: serviceTitle,
      description: serviceDescription,
      category: category,
      location: isRemote ? "remote" : location ? { city: location } : undefined,
      price: price ? parseFloat(price) : undefined,
      currency: price ? currency || undefined : undefined,
    };
    setLoading(true);
    try {
      await uploadNewService(newService, medias);
    } catch (error) {
      console.error("Error uploading new service:", error);
      throw new Error(`Failed to upload new service: ${error}`);
    }
    setLoading(false);
    navigation.popToTop();
  };

  const submitButtonDisabled =
    !serviceTitle ||
    !serviceDescription ||
    !category ||
    (!isRemote && !location) ||
    (price && !currency) ||
    loading;

  return (
    <>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
      >
        <TextField
          label="Service Title*"
          placeholder="Enter your service title"
          value={serviceTitle}
          onChangeText={(text) => handleFieldChange("title", text)}
        />
        <TextField
          label="Description*"
          placeholder="Describe your service in detail"
          multiline
          numberOfLines={4}
          value={serviceDescription}
          onChangeText={(text) => handleFieldChange("description", text)}
        />
        <DropdownInput
          label="Category*"
          placeholder="Select a category"
          optionsList={serviceCategories?.map((cat) => ({
            label: cat,
            value: cat.toLowerCase(),
          }))}
          onSelectionChange={(option) => {
            handleFieldChange("category", option?.value);
          }}
          selectedValue={category}
          style={sharedStyles.flex1}
        />
        <View style={[styles.locationContainer]}>
          <Text style={[textStyles.mini]}>Location</Text>
          <SegmentedPicker
            options={[
              { label: "Remote", value: true },
              { label: "On-site", value: false },
            ]}
            selectedValue={isRemote}
            onValueChange={(value) => handleFieldChange("isRemote", value)}
          />
          {!isRemote && (
            <CitySelectorDropDown
              onSelectionChange={(option) => {
                handleFieldChange("location", option?.value || "");
              }}
              selectedValue={location}
            />
          )}
        </View>
        <View style={sharedStyles.horizontalView}>
          <TextField
            label="Price"
            placeholder="Enter price (optional)"
            value={price}
            onChangeText={(text) => handleFieldChange("price", text)}
            keyboardType="numeric"
            style={sharedStyles.flex1}
          />
          <DropdownInput
            label="Currency"
            placeholder="Currency"
            optionsList={currencies}
            onSelectionChange={(option) => {
              handleFieldChange("currency", option?.value || "EUR");
            }}
            selectedValue={currency}
            style={sharedStyles.flex1}
            clearSelectionDisabled
          />
        </View>
        <AddNewMediaComponent
          medias={medias}
          setMedias={setMedias}
          placeholder="Add photos and videos of your service"
        />
      </ScrollView>
      <MainButton
        title="Create Service"
        loading={loading}
        onPress={handleUploadNewService}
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
  locationContainer: {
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
