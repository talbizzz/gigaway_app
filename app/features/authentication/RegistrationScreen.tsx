import { StyleSheet, Text, View } from "react-native";

export const RegistrationScreen = () => {
  return (
    <View style={styles.container}>
      <Text>Registration Screen</Text>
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
