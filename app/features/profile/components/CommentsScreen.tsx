import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { StyleSheet, View } from "react-native";
import { BottomSheetWrapper } from "../../../core/components/BottomSheetWrapper";
import { MainStackParams } from "../../../navigation/MainStack";
import {
  removeActivityLike,
  uploadActivityLike,
} from "../utils/activityLikesAndCommentsUtils";
import { useHandleActivityLikesAndComments } from "../utils/useHandleActivityLikesAndComments";
import { useHandleGetUserActivity } from "../utils/useHandleGetUserActivity";
import { CommentInput } from "./CommentInput";
import { CommentsSection } from "./CommentsSection";

export type CommentsScreenParams = {
  activityId: string;
  userId: string;
};

type Props = NativeStackScreenProps<MainStackParams, "CommentsScreen">;

export const CommentsScreen = (props: Props) => {
  const { userId, activityId } = props.route.params;
  const { isLoading, userActivity, error } =
    useHandleGetUserActivity(activityId);

  const { comments } = useHandleActivityLikesAndComments(
    userActivity?.likeIds ?? [],
    userActivity?.commentIds ?? []
  );

  const likes = userActivity?.likeIds || [];
  const didUserLikeActivity = likes.includes(userId);

  const handleLikePress = async () => {
    if (!activityId || !userId) {
      console.error("User activity or user ID is not available");
      return;
    }
    if (didUserLikeActivity) {
      await removeActivityLike(activityId, userId);
    } else {
      await uploadActivityLike(activityId, userId);
    }
  };

  return (
    <BottomSheetWrapper
      footerComponent={<CommentInput activityId={activityId} />}
    >
      <View style={[styles.container]}>
        <CommentsSection comments={comments} />
      </View>
    </BottomSheetWrapper>
  );
};

const styles = StyleSheet.create({
  container: {
    display: "flex",
    flexDirection: "column",
    height: "100%",
  },

  inputContainer: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    padding: 10,
    backgroundColor: "transparent",
  },
});
