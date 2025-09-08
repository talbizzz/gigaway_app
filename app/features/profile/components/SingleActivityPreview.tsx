import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { MediaDisplay } from "../../../core/components/MediaDisplay";
import { ThemeSVG } from "../../../core/components/ThemeSVG";
import { hexWithOpacity } from "../../../core/utils/helpers";
import { useMainStore } from "../../../store/mainStore";
import { getUser } from "../../../store/userSlice";
import { sharedStyles } from "../../../styles/sharedStyles";
import { useStyles } from "../../../styles/theme";
import { Service } from "../../../types/activities/ServiceType";
import { Trip } from "../../../types/activities/TripType";
import { Media } from "../../../types/MediaType";
import { User } from "../../../types/UserType";
import {
  removeActivityLike,
  uploadActivityLike,
} from "../utils/activityLikesAndCommentsUtils";
import { useHandleActivityLikesAndComments } from "../utils/useHandleActivityLikesAndComments";
import { useHandleGetUserActivity } from "../utils/useHandleGetUserActivity";
import { CommentInput } from "./CommentInput";
import { CommentsSection } from "./CommentsSection";
import { ProfilePicturePreview } from "./ProfilePicturePreview";

type Props = {
  activityId?: string;
  selectedUser?: User;
};

export const SingleActivityPreview = (props: Props) => {
  const { activityId, selectedUser } = props;
  const theme = useStyles();

  const mainUser = useMainStore(getUser);
  const user = selectedUser || mainUser;

  const { isLoading, userActivity, error } =
    useHandleGetUserActivity(activityId);

  const { comments } = useHandleActivityLikesAndComments(
    userActivity?.likeIds ?? [],
    userActivity?.commentIds ?? []
  );

  const activityType = userActivity?.type;
  const activityLocation =
    activityType === "trip" ||
    activityType === "service" ||
    activityType === "gig"
      ? (userActivity?.content as Trip | Service).location
      : undefined;

  // Get medias from the activity content
  const getActivityMedias = (): Media[] => {
    if (!userActivity?.content) return [];

    const content = userActivity.content;

    // Check if content has medias property and return it, otherwise return empty array
    if ("medias" in content && Array.isArray(content.medias)) {
      return content.medias;
    }

    return [];
  };

  const activityMedias = getActivityMedias();

  if (isLoading || !userActivity) {
    return null; // or a loading indicator
  }

  const likes = userActivity.likeIds || [];
  const didUserLikeActivity = likes.includes(user?.id || "");
  const handleLikePress = async () => {
    if (!userActivity || !user?.id) {
      console.error("User activity or user ID is not available");
      return;
    }
    if (didUserLikeActivity) {
      // If user already liked the activity, remove like
      await removeActivityLike(userActivity.id, user?.id || "");
    } else {
      await uploadActivityLike(userActivity.id, user?.id || "");
    }
  };

  return (
    <View
      style={[
        styles.container,
        {
          borderColor: hexWithOpacity(theme.colors.medium, 0.1),
        },
      ]}
      key={activityId}
    >
      <View style={[styles.header, sharedStyles.paddingHorizontal20]}>
        <ProfilePicturePreview
          profilePictureUrl={user?.profileDetails?.profilePictureUrl}
          width={20}
          height={20}
        />
        <View>
          <Text
            style={[theme.fontStyles.small, { color: theme.colors.medium }]}
          >
            {user?.personalInfo?.name} {user?.personalInfo?.familyName} shared a
            new {activityType}
          </Text>
          {activityLocation && (
            <Text style={theme.fontStyles.small}>
              {activityLocation === "remote"
                ? "remote "
                : `📍 ${activityLocation?.city} `}
            </Text>
          )}
        </View>
      </View>
      <View style={[styles.content, sharedStyles.paddingHorizontal20]}>
        <Text style={theme.fontStyles.body}>
          {userActivity.content.description}
        </Text>
      </View>
      {activityMedias.length > 0 && (
        <View style={styles.mediaContainer}>
          <MediaDisplay
            medias={activityMedias}
            aspectRatio={1}
            showCounter={true}
          />
        </View>
      )}
      <View style={[styles.footer, sharedStyles.paddingHorizontal20]}>
        <Text style={theme.fontStyles.mini}>
          {new Date(userActivity.createdAt ?? "").toLocaleDateString("en-US", {
            weekday: "long",
            month: "long",
            day: "numeric",
          })}
        </Text>
        <View style={sharedStyles.row}>
          <TouchableOpacity
            onPress={handleLikePress}
            style={[sharedStyles.row, sharedStyles.gap0]}
          >
            <ThemeSVG
              name="Heart"
              width={32}
              height={32}
              primaryColor={theme.colors.primary}
              secondaryColor={
                didUserLikeActivity
                  ? theme.colors.primary
                  : theme.colors.background
              }
            />
          </TouchableOpacity>
          <View style={[sharedStyles.row, sharedStyles.gap0]}>
            <ThemeSVG
              name="Comment"
              width={32}
              height={32}
              primaryColor={theme.colors.primary}
              secondaryColor={theme.colors.background}
            />
            <Text
              style={[
                theme.fontStyles.mini,
                { color: theme.colors.medium, marginLeft: 5 },
              ]}
            >
              {userActivity.commentIds?.length ?? 0} comments
            </Text>
          </View>
        </View>
      </View>
      {comments.length > 0 && (
        <>
          <CommentsSection comments={comments} maxCommentsToShow={3} />
          <View
            style={[
              sharedStyles.dividerView,
              {
                backgroundColor: hexWithOpacity(theme.colors.medium, 0.05),
                marginVertical: 8,
                marginHorizontal: 20,
              },
            ]}
          />
        </>
      )}
      <CommentInput
        activityId={userActivity.id}
        onCommentAdded={() => {
          // Comments will automatically update via the real-time listener
          // No need to manually refresh
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "column",
    alignItems: "center",
    width: "100%",
    borderBottomWidth: 1,
    paddingBottom: 10,
    marginBottom: 10,
  },
  header: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    padding: 10,
  },
  content: {
    width: "100%",
    padding: 10,
    borderRadius: 8,
  },
  mediaContainer: {
    width: "100%",
    marginVertical: 10,
  },
  footer: {
    width: "100%",
    gap: 10,
  },
});
