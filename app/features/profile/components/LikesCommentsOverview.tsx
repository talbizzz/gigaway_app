import { StyleSheet, Text, View } from "react-native";
import { CustomButton } from "../../../core/components/buttons/CustomButton";
import { IconButton } from "../../../core/components/buttons/IconButton";
import { sharedStyles } from "../../../styles/sharedStyles";
import { useStyles } from "../../../styles/theme";

type Props = {
  likeActive: boolean;
  commentsCount: number;
  handleLikePress: () => void;
  handleViewAllComments: () => void;
};

export const LikesCommentsOverview = (props: Props) => {
  const { likeActive, handleLikePress, commentsCount, handleViewAllComments } =
    props;
  const theme = useStyles();
  return (
    <View style={[styles.container, sharedStyles.row]}>
      <IconButton
        icon="Heart"
        size={32}
        primaryColor={theme.colors.primary}
        secondaryColor={
          likeActive ? theme.colors.primary : theme.colors.background
        }
        onPress={handleLikePress}
      />
      <CustomButton
        style={[sharedStyles.row, sharedStyles.gap0]}
        onPress={handleViewAllComments}
      >
        <IconButton
          icon="Comment"
          size={32}
          primaryColor={theme.colors.primary}
          secondaryColor={theme.colors.background}
        />
        <Text
          style={[
            theme.fontStyles.mini,
            { color: theme.colors.medium, marginLeft: 5 },
          ]}
        >
          {commentsCount} comments
        </Text>
      </CustomButton>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    paddingTop: 10,
    paddingHorizontal: 20,
  },
});
