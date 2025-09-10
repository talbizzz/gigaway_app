import { StyleSheet, Text, View } from "react-native";
import { TextButton } from "../../../core/components/buttons/TextButton";
import { useStyles } from "../../../styles/theme";
import { Comment } from "../../../types/CommentType";
import { useHandleGetMultipleUsers } from "../utils/useHandleGetMultipleUsers";
import { CommentPreview } from "./CommentPreview";

type Props = {
  comments: Comment[];
  maxCommentsToShow?: number;
  handleViewAllComments?: () => void;
};

export const CommentsSection = (props: Props) => {
  const {
    comments,
    maxCommentsToShow = comments?.length || 0,
    handleViewAllComments,
  } = props;
  const theme = useStyles();

  if (!comments || comments.length === 0) {
    return null;
  }

  const sortedComments = [...comments].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  const commentsToShow = sortedComments.slice(0, maxCommentsToShow);
  const hasMoreComments = sortedComments.length > maxCommentsToShow;

  const userIds = [...new Set(commentsToShow.map((comment) => comment.userId))];

  const { users, isLoading } = useHandleGetMultipleUsers(userIds);

  if (isLoading) {
    return (
      <View style={[styles.container, styles.loadingContainer]}>
        <Text style={[theme.fontStyles.mini, { color: theme.colors.medium }]}>
          Loading comments...
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {commentsToShow.map((comment) => {
        const commentAuthor = users[comment.userId];
        // Only render if we have the user data
        if (!commentAuthor) return null;

        return (
          <CommentPreview
            key={comment.id}
            comment={comment}
            commentAuthor={commentAuthor}
          />
        );
      })}
      {hasMoreComments && (
        <TextButton
          title={`View all ${sortedComments.length} comments`}
          color={theme.colors.dark}
          underline
          onPress={handleViewAllComments}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
    paddingHorizontal: 20,
    gap: 10,
    paddingVertical: 10,
  },

  loadingContainer: {
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
});
