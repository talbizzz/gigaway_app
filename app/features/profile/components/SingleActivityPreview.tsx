import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { MediaDisplay } from "../../../core/components/MediaDisplay";
import { hexWithOpacity } from "../../../core/utils/helpers";
import { MainStackParams } from "../../../navigation/MainStack";
import { useMainStore } from "../../../store/mainStore";
import { getUser } from "../../../store/userSlice";
import { sharedStyles } from "../../../styles/sharedStyles";
import { useStyles } from "../../../styles/theme";
import { Activity } from "../../../types/ActivityType";
import { Media } from "../../../types/MediaType";
import { User } from "../../../types/UserType";
import {
  removeActivityLike,
  uploadActivityLike,
} from "../utils/activityLikesAndCommentsUtils";
import { useHandleGetUserActivityContent } from "../utils/useHandleGetUserActivityContent";
import { LikesCommentsOverview } from "./LikesCommentsOverview";
import { ProfilePicturePreview } from "./ProfilePicturePreview";

type Props = {
  activity: Activity;
  selectedUser?: User;
};

export const SingleActivityPreview = (props: Props) => {
  const { activity, selectedUser } = props;
  const theme = useStyles();
  const [isLikePending, setIsLikePending] = useState(false);

  const navigation =
    useNavigation<NativeStackNavigationProp<MainStackParams>>();

  const mainUser = useMainStore(getUser);
  const user = selectedUser || mainUser;

  const {
    content,
    likeIds,
    commentIds,
    type,
    userActivityId,
    creationDate,
    location,
  } = useHandleGetUserActivityContent(activity);

  // Get medias from the activity content
  const getActivityMedias = (): Media[] => {
    if (!content) return [];

    // Check if content has medias property and return it, otherwise return empty array
    if ("medias" in content && Array.isArray(content.medias)) {
      return content.medias;
    }

    return [];
  };

  const activityMedias = getActivityMedias();

  const likes = likeIds || [];
  const didUserLikeActivity = likes.includes(user?.id || "");
  const handleLikePress = async () => {
    if (!user?.id || !userActivityId || isLikePending) {
      console.error(
        "User activity or user ID is not available, or operation is pending"
      );
      return;
    }

    setIsLikePending(true);
    try {
      if (didUserLikeActivity) {
        // If user already liked the activity, remove like
        await removeActivityLike(userActivityId, user?.id || "");
      } else {
        await uploadActivityLike(userActivityId, user?.id || "");
      }
    } catch (error) {
      console.error("Error handling like:", error);
    } finally {
      setIsLikePending(false);
    }
  };

  const handleViewAllComments = () => {
    if (!userActivityId || !user?.id) return;
    navigation.navigate("CommentsScreen", {
      activityId: userActivityId,
      userId: user?.id,
    });
  };

  return (
    <View
      style={[
        styles.container,
        {
          borderColor: hexWithOpacity(theme.colors.medium, 0.1),
        },
      ]}
      key={activity.id}
    >
      <View style={[styles.header, sharedStyles.paddingHorizontal20]}>
        <ProfilePicturePreview
          profilePictureUrl={user?.profileDetails?.profilePictureUrl}
          width={40}
          height={40}
        />
        <View>
          <Text
            style={[theme.fontStyles.small, { color: theme.colors.medium }]}
          >
            {user?.personalInfo?.name} shared a new {type}
          </Text>
          {location && (
            <Text style={theme.fontStyles.small}>
              {location === "remote" ? "remote " : `📍 ${location?.city} `}
            </Text>
          )}
        </View>
      </View>
      <View style={[styles.content, sharedStyles.paddingHorizontal20]}>
        <Text style={theme.fontStyles.h4}>{content?.title}</Text>
        <Text style={theme.fontStyles.body}>{content?.description}</Text>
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
      <View style={[styles.footer]}>
        <Text style={[theme.fontStyles.mini, sharedStyles.paddingHorizontal20]}>
          {new Date(creationDate ?? "").toLocaleDateString("en-US", {
            weekday: "long",
            month: "long",
            day: "numeric",
          })}
        </Text>
        <LikesCommentsOverview
          likeActive={didUserLikeActivity}
          handleLikePress={handleLikePress}
          handleViewAllComments={handleViewAllComments}
          commentsCount={activity.commentIds?.length || 0}
        />
      </View>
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
