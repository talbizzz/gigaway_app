import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { StyleSheet, View } from "react-native";
import { BarredIconComponent } from "../../../core/components/BarredIconComponent";
import { BottomSheetWrapper } from "../../../core/components/BottomSheetWrapper";
import { MainStackParams } from "../../../navigation/MainStack";
import { useHandleActivityComments } from "../utils/useHandleActivityComments";
import { CommentInput } from "./CommentInput";
import { CommentsSection } from "./CommentsSection";

export type CommentsScreenParams = {
  activityId: string;
  userId: string;
};

type Props = NativeStackScreenProps<MainStackParams, "CommentsScreen">;

export const CommentsScreen = (props: Props) => {
  const { activityId } = props.route.params;
  const { comments } = useHandleActivityComments(activityId ?? "");

  const handleCommentAdded = () => {
    // Since we're using real-time listeners (onSnapshot),
    // the comments will automatically update when a new comment is added
    // No additional refresh logic needed here as Firebase handles it
    console.log(
      "Comment added - activity will update automatically via onSnapshot"
    );
  };

  return (
    <BottomSheetWrapper
      footerComponent={
        <CommentInput
          activityId={activityId}
          onCommentAdded={handleCommentAdded}
        />
      }
    >
      <View style={[styles.container]}>
        <CommentsSection comments={comments} />
      </View>
      {
        comments?.length === 0 && (
          <BarredIconComponent iconName="Comment" title="Comment" />
        ) /* Show when there are no comments */
      }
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
