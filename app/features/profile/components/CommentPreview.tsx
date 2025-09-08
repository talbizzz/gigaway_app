import { StyleSheet, Text, View } from "react-native";
import { hexWithOpacity } from "../../../core/utils/helpers";
import { sharedStyles } from "../../../styles/sharedStyles";
import { useStyles } from "../../../styles/theme";
import { Comment } from "../../../types/CommentType";
import { User } from "../../../types/UserType";
import { ProfilePicturePreview } from "./ProfilePicturePreview";

type Props = {
  comment: Comment;
  commentAuthor?: User;
};

export const CommentPreview = (props: Props) => {
  const { comment, commentAuthor } = props;
  const theme = useStyles();

  if (!commentAuthor) {
    return null; // Don't render if user data is not provided
  }

  const authorName = `${commentAuthor.personalInfo?.name || ""} ${
    commentAuthor.personalInfo?.familyName || ""
  }`.trim();
  const timeAgo = getTimeAgo(comment.createdAt);

  return (
    <View style={[styles.container]}>
      <ProfilePicturePreview
        profilePictureUrl={commentAuthor.profileDetails?.profilePictureUrl}
        width={24}
        height={24}
      />
      <View style={styles.contentContainer}>
        <View
          style={[
            styles.commentBubble,
            { backgroundColor: hexWithOpacity(theme.colors.light, 0.5) },
          ]}
        >
          <Text style={[theme.fontStyles.small, styles.authorName]}>
            {authorName}
          </Text>
          <Text style={[theme.fontStyles.body, { color: theme.colors.dark }]}>
            {comment.content}
          </Text>
        </View>
        <View style={[sharedStyles.row, styles.metaContainer]}>
          <Text style={[theme.fontStyles.mini, { color: theme.colors.medium }]}>
            {timeAgo}
          </Text>
          <Text
            style={[
              theme.fontStyles.mini,
              { color: hexWithOpacity(theme.colors.medium, 0.8) },
            ]}
          >
            Reply
          </Text>
        </View>
      </View>
    </View>
  );
};

// Helper function to format time ago
const getTimeAgo = (dateString: string): string => {
  const now = new Date();
  const commentDate = new Date(dateString);
  const diffInMinutes = Math.floor(
    (now.getTime() - commentDate.getTime()) / (1000 * 60)
  );

  if (diffInMinutes < 1) {
    return "now";
  } else if (diffInMinutes < 60) {
    return `${diffInMinutes}m`;
  } else if (diffInMinutes < 1440) {
    // 24 hours
    const hours = Math.floor(diffInMinutes / 60);
    return `${hours}h`;
  } else if (diffInMinutes < 10080) {
    // 7 days
    const days = Math.floor(diffInMinutes / 1440);
    return `${days}d`;
  } else {
    const weeks = Math.floor(diffInMinutes / 10080);
    return `${weeks}w`;
  }
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "flex-start",
    paddingVertical: 8,
    paddingHorizontal: 20,
    gap: 12,
  },
  contentContainer: {
    flex: 1,
    gap: 4,
  },
  commentBubble: {
    borderRadius: 16,
    paddingVertical: 8,
    paddingHorizontal: 12,
    gap: 2,
  },
  authorName: {
    fontWeight: "600",
  },
  metaContainer: {
    paddingLeft: 12,
    gap: 15,
  },
});
