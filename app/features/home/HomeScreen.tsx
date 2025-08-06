import { StyleSheet, Text, View } from "react-native";
import { useMainStore } from "../../store/mainStore";
import { getUser } from "../../store/userSlice";

export const HomeScreen = () => {
  const user = useMainStore(getUser);
  console.log("User in HomeScreen:", user);
  return (
    <View style={styles.container}>
      <Text>Home Screen</Text>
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
