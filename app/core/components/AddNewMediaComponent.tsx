import * as ImagePicker from "expo-image-picker";
import React from "react";
import { StyleSheet, ViewStyle } from "react-native";
import { useStyles } from "../../styles/theme";
import { Media } from "../../types/MediaType";
import { hexWithOpacity } from "../utils/helpers";
import { MediaPreview } from "./MediaPreview";
import { CustomButton } from "./buttons/CustomButton";
import { TextButton } from "./buttons/TextButton";

type Props = {
  medias: Media[];
  setMedias: (medias: Media[]) => void;
  style?: ViewStyle;
  disabled?: boolean;
  placeholder?: string;
};

export const AddNewMediaComponent = (props: Props) => {
  const medias = props.medias || [];
  const setMedias = props.setMedias || (() => {});
  const theme = useStyles();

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
      const newMedias = result.assets.map(
        (asset) =>
          ({
            id: asset.uri,
            uri: asset.uri,
            type: asset.type === "video" ? "video" : "image",
          } as Media)
      );
      setMedias([...medias, ...newMedias]);
    }
  };

  return (
    <CustomButton
      style={[
        styles.container,
        {
          borderColor: theme.colors.light,
          backgroundColor: hexWithOpacity(theme.colors.light, 0.1),
        },
        props.style,
      ]}
      onPress={pickImage}
    >
      <TextButton
        title={props.placeholder || "Add Media"}
        color={hexWithOpacity(theme.colors.medium, 0.7)}
        icon="Plus"
        onPress={pickImage}
      />
      {medias.length > 0 && <MediaPreview medias={medias} />}
    </CustomButton>
  );
};

const styles = StyleSheet.create({
  container: {
    gap: 10,
    borderWidth: 1,
    borderRadius: 10,
    padding: 20,
  },
});
