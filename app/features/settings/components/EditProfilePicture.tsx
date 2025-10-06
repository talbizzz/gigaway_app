import * as ImagePicker from "expo-image-picker";
import { StyleSheet } from "react-native";
import { CustomButton } from "../../../core/components/buttons/CustomButton";
import { ThemeSVG } from "../../../core/components/ThemeSVG";
import { hexWithOpacity } from "../../../core/utils/helpers";
import { useStyles } from "../../../styles/theme";
import { Media } from "../../../types/MediaType";
import { ProfilePicturePreview } from "../../profile/components/ProfilePicturePreview";
import { uploadUserNewProfilePicture } from "../utils/uploadUserNewProfilePicture";

type Props = {
  pictureUrl?: string;
  style?: object;
};

export const EditProfilePicture = (props: Props) => {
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
      await uploadUserNewProfilePicture(newMedias[0]);
    }
  };
  return (
    <CustomButton
      onPress={pickImage}
      style={[styles.verticalContainer, props.style]}
    >
      <ProfilePicturePreview
        profilePictureUrl={props.pictureUrl}
        style={[
          styles.profileImageEditButton,
          { backgroundColor: hexWithOpacity(theme.colors.medium, 0.1) },
        ]}
      />
      <ThemeSVG
        name="Edit"
        width={18}
        height={18}
        primaryColor={theme.colors.medium}
        style={styles.editIcon}
      />
    </CustomButton>
  );
};

const styles = StyleSheet.create({
  profileImageEditButton: {
    borderRadius: 100,
  },
  verticalContainer: {
    flexDirection: "column",
    alignItems: "center",
    alignSelf: "center",
    justifyContent: "center",
  },
  editIcon: {
    position: "absolute",
    bottom: 0,
    right: 0,
  },
});
