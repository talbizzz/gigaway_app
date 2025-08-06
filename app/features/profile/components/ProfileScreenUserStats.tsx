import { StyleSheet, View } from "react-native";
import { useStyles } from "../../../styles/theme";
import { ProfileScreenUserSingleStat } from "./ProfileScreenUserSingleStat";

type Props = {
  postsIds?: string[];
  followersIds?: string[];
  followingIds?: string[];
};

export const ProfileScreenUserStats = (props: Props) => {
  const { postsIds, followersIds, followingIds } = props;
  const amountPosts = postsIds?.length || 0;
  const amountFollowers = followersIds?.length || 0;
  const amountFollowing = followingIds?.length || 0;
  const theme = useStyles();
  return (
    <View style={styles.container}>
      <ProfileScreenUserSingleStat title="Posts" value={amountPosts} />
      <ProfileScreenUserSingleStat title="Followers" value={amountFollowers} />
      <ProfileScreenUserSingleStat title="Following" value={amountFollowing} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
});
