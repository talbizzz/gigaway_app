import { StyleSheet, View } from "react-native";
import { useHandleGetUserActivityIds } from "../utils/useHandleGetUserActivityIds";
import { SingleActivityPreview } from "./SingleActivityPreview";

export const UserPersonalFeed = () => {
  const { userActivityIds, isLoading, error } = useHandleGetUserActivityIds();
  return (
    <View style={styles.container}>
      {userActivityIds.map((activityId) => (
        <SingleActivityPreview key={activityId} activityId={activityId} />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "flex-start",
    alignItems: "stretch",
    width: "100%",
    paddingTop: 10,
  },
});
