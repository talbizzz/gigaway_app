import { useState } from "react";
import { StyleSheet, TextInput, View } from "react-native";
import { IconButton } from "../../../core/components/buttons/IconButton";
import { hexWithOpacity } from "../../../core/utils/helpers";
import { useMainStore } from "../../../store/mainStore";
import { getUser } from "../../../store/userSlice";
import { sharedStyles } from "../../../styles/sharedStyles";
import { useStyles } from "../../../styles/theme";
import { uploadActivityComment } from "../utils/activityLikesAndCommentsUtils";
import { ProfilePicturePreview } from "./ProfilePicturePreview";

type Props = {
  activityId: string;
  onCommentAdded?: () => void;
};

export const CommentInput = (props: Props) => {
  const { activityId, onCommentAdded } = props;
  const theme = useStyles();
  const [commentText, setCommentText] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const currentUser = useMainStore(getUser);

  const handleSubmitComment = async () => {
    if (!commentText.trim() || !currentUser?.id || isSubmitting) {
      return;
    }

    setIsSubmitting(true);
    try {
      await uploadActivityComment(
        activityId,
        commentText.trim(),
        currentUser.id
      );
      setCommentText("");
      onCommentAdded?.();
    } catch (error) {
      console.error("Error submitting comment:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const canSubmit = commentText.trim().length > 0 && !isSubmitting;

  return (
    <View style={[styles.container, sharedStyles.paddingHorizontal20]}>
      <ProfilePicturePreview
        profilePictureUrl={currentUser?.profileDetails?.profilePictureUrl}
        width={32}
        height={32}
      />
      <View style={styles.inputContainer}>
        <TextInput
          style={[
            theme.fontStyles.body,
            styles.textInput,
            {
              borderColor: hexWithOpacity(theme.colors.light, 0.8),
              backgroundColor: hexWithOpacity(theme.colors.background, 1),
              color: theme.colors.dark,
            },
          ]}
          placeholder="Add a comment..."
          placeholderTextColor={hexWithOpacity(theme.colors.medium, 0.6)}
          value={commentText}
          onChangeText={setCommentText}
          multiline
          maxLength={500}
          returnKeyType="send"
          blurOnSubmit={false}
          textAlignVertical="top"
        />
        {(canSubmit || isSubmitting) && (
          <IconButton
            icon="ArrowRight"
            size={20}
            primaryColor={theme.colors.medium}
            disabled={isSubmitting || !canSubmit}
            onPress={handleSubmitComment}
          />
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    width: "100%",
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    width: "85%",
  },
  textInput: {
    borderRadius: 15,
    borderWidth: 1,
    paddingHorizontal: 20,
    paddingTop: 15,
    paddingBottom: 20,
    textAlignVertical: "center",
    flexGrow: 1,
  },
});
