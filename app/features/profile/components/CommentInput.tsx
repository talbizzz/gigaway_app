import { useState } from "react";
import { StyleSheet, TextInput, TouchableOpacity, View } from "react-native";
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
        width={24}
        height={24}
      />
      <View style={styles.inputContainer}>
        <TextInput
          style={[
            theme.fontStyles.body,
            styles.textInput,
            {
              borderColor: hexWithOpacity(theme.colors.light, 0.8),
              backgroundColor: hexWithOpacity(theme.colors.light, 0.3),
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
        {canSubmit && (
          <TouchableOpacity
            style={[
              styles.sendButton,
              {
                backgroundColor: hexWithOpacity(theme.colors.primary, 0.1),
              },
            ]}
            onPress={handleSubmitComment}
            disabled={isSubmitting}
          >
            <IconButton
              icon="ArrowRight"
              size={20}
              primaryColor={theme.colors.primary}
              disabled={isSubmitting}
            />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "flex-start",
    paddingVertical: 12,
    paddingBottom: 16,
    gap: 12,
    backgroundColor: "transparent",
    width: "100%",
  },
  inputContainer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "flex-end",
    position: "relative",
  },
  textInput: {
    flex: 1,
    borderRadius: 20,
    borderWidth: 1,
    paddingHorizontal: 16,
    paddingVertical: 8,
    minHeight: 36,
    maxHeight: 100,
    textAlignVertical: "center",
    fontSize: 16,
    lineHeight: 20,
  },
  sendButton: {
    position: "absolute",
    right: 4,
    bottom: 4,
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
  },
});
