import * as ImagePicker from "expo-image-picker";
import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ViewStyle,
} from "react-native";
import { colors } from "../../styles/colors";
import { textStyles } from "../../styles/textStyles";
import { hexWithOpacity } from "../utils/helpers";
import { MediaPreview } from "./MediaPreview";
import { ThemeSVG } from "./ThemeSVG";

type Props = {
  style?: ViewStyle;
  disabled?: boolean;
  placeholder?: string;
};

export const AddNewMediaComponent = (props: Props) => {
  const [selectedImages, setSelectedImages] = useState<string[]>([]);

  const pickImage = async () => {
    // No permissions request is necessary for launching the image library
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images", "videos"],
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
      base64: true,
      selectionLimit: 0,
    });

    if (!result.canceled) {
      setSelectedImages((prev) => [...prev, result.assets[0].uri]);
    }
  };

  return (
    <View style={[styles.container, props.style]}>
      <TouchableOpacity
        style={[styles.inputButton, false && styles.inputButtonDisabled]}
        onPress={pickImage}
        // disabled={disabled}
        activeOpacity={0.7}
      >
        <View style={styles.contentContainer}>
          <View style={styles.iconContainer}>
            <ThemeSVG
              name="Plus"
              width={24}
              height={24}
              primaryColor={props.disabled ? colors.medium : colors.primary}
            />
          </View>
          <Text
            style={[
              styles.placeholderText,
              props.disabled && styles.placeholderTextDisabled,
            ]}
          >
            {props.placeholder}
          </Text>
        </View>
      </TouchableOpacity>
      {selectedImages.length > 0 && (
        <MediaPreview mediasUrls={selectedImages} />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    gap: 10,
  },
  inputButton: {
    padding: 16,
    backgroundColor: colors.light,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: hexWithOpacity(colors.medium, 0.2),
    alignItems: "center",
    justifyContent: "center",
    minHeight: 60,
  },
  inputButtonDisabled: {
    opacity: 0.5,
  },
  contentContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  iconContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: hexWithOpacity(colors.primary, 0.1),
    alignItems: "center",
    justifyContent: "center",
  },
  placeholderText: {
    ...textStyles.body,
    color: colors.medium,
    flex: 1,
    textAlign: "left",
  },
  placeholderTextDisabled: {
    color: hexWithOpacity(colors.medium, 0.5),
  },
  image: {
    width: 200,
    height: 200,
  },
});
