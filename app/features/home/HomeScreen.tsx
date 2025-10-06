import { StyleSheet, View } from "react-native";
import { BarredIconComponent } from "../../core/components/BarredIconComponent";
import { useMainStore } from "../../store/mainStore";
import { getUser } from "../../store/userSlice";

export const HomeScreen = () => {
  const user = useMainStore(getUser);
  return (
    <View style={styles.container}>
      <BarredIconComponent iconName="Feed" title="Post" />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },
});
