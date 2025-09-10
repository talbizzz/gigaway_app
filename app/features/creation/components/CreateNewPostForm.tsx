import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useState } from "react";
import { StyleSheet } from "react-native";
import { ScrollView } from "react-native-gesture-handler";
import { AddNewMediaComponent } from "../../../core/components/AddNewMediaComponent";
import { MainButton } from "../../../core/components/buttons/MainButton";
import { CountryCitySelectorDropDown } from "../../../core/components/textInput/CountryCitySelectorDropDown";
import { TextField } from "../../../core/components/textInput/TextField";
import { MainStackParams } from "../../../navigation/MainStack";
import { Post } from "../../../types/activities/PostType";
import { uploadNewPost } from "../utils/uploadNewPost";
import { useHandleCreateNewPost } from "../utils/useHandleCreateNewPost";

export const CreateNewPostForm = () => {
  const navigation =
    useNavigation<NativeStackNavigationProp<MainStackParams>>();

  const [loading, setLoading] = useState(false);
  const {
    postTitle,
    postDescription,
    city,
    handleFieldChange,
    setMedias,
    medias,
  } = useHandleCreateNewPost();

  const newPost: Post = {
    title: postTitle,
    description: postDescription,
    location: { city },
  };

  const handleUploadNewPost = async () => {
    console.log("Uploading new post:", newPost);
    setLoading(true);
    try {
      await uploadNewPost(newPost, medias);
    } catch (error) {
      console.error("Error uploading new post:", error);
      throw new Error(`Failed to upload new post: ${error}`);
    }
    setLoading(false);
    navigation.popToTop();
  };

  const submitButtonDisabled = !postDescription;

  return (
    <>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
      >
        <TextField
          label="Title"
          placeholder="Enter a title (optional)"
          value={postTitle}
          onChangeText={(text) => handleFieldChange("title", text)}
        />
        <TextField
          label="Description"
          placeholder="What's on your mind?"
          multiline
          numberOfLines={4}
          value={postDescription}
          onChangeText={(text) => handleFieldChange("description", text)}
        />
        <CountryCitySelectorDropDown
          selectedValue={city}
          onSelectionChange={(option) => {
            handleFieldChange("city", option?.value || "");
          }}
        />
        <AddNewMediaComponent
          medias={medias}
          setMedias={setMedias}
          placeholder="Add photos and videos to your post"
        />
      </ScrollView>
      <MainButton
        title="Create Post"
        loading={loading}
        onPress={handleUploadNewPost}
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
