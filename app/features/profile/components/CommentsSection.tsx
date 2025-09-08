import { StyleSheet, Text, View } from "react-native";
import { sharedStyles } from "../../../styles/sharedStyles";
import { useStyles } from "../../../styles/theme";
import { Comment } from "../../../types/CommentType";
import { useHandleGetMultipleUsers } from "../utils/useHandleGetMultipleUsers";
import { CommentPreview } from "./CommentPreview";

type Props = {
  comments: Comment[];
  maxCommentsToShow?: number;
};

export const CommentsSection = (props: Props) => {
  const { comments, maxCommentsToShow = 3 } = props;
  const theme = useStyles();

  if (!comments || comments.length === 0) {
    return null;
  }

  // Sort comments by creation date (newest first for Instagram-like behavior)
  const sortedComments = [...comments].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  // Limit the number of comments to show
  const commentsToShow = sortedComments.slice(0, maxCommentsToShow);
  const hasMoreComments = sortedComments.length > maxCommentsToShow;

  // Get unique user IDs from comments
  const userIds = [...new Set(commentsToShow.map((comment) => comment.userId))];

  // Batch fetch user data
  const { users, isLoading } = useHandleGetMultipleUsers(userIds);

  // Don't render anything while loading user data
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
      {hasMoreComments && (
        <View
          style={[styles.viewAllContainer, sharedStyles.paddingHorizontal20]}
        >
          <Text
            style={[theme.fontStyles.small, { color: theme.colors.medium }]}
          >
            View all {sortedComments.length} comments
          </Text>
        </View>
      )}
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
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
  },
  viewAllContainer: {
    paddingVertical: 4,
  },
  loadingContainer: {
    paddingHorizontal: 20,
    paddingVertical: 8,
  },
});
