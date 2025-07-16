import { ImageBackground, StyleSheet, View } from "react-native";
import { TextField } from "../../core/components/textInput/TextField";
import getAsset from "../../core/utils/getAsset";
import { useStyles } from "../../styles/theme";

export const LoginScreen = () => {
  const theme = useStyles();
  return (
    <ImageBackground
      source={getAsset("authenticationBackground")} // Update path as needed
      style={styles.background}
      resizeMode="cover"
    >
      <View
        style={[styles.container, { backgroundColor: theme.colors.background }]}
      >
        <TextField
          label="Email"
          placeholder="Enter your email"
          keyboardType="email-address"
          autoCapitalize="none"
          style={{ width: "100%", marginBottom: 20 }}
          textToTheLeft
        />
        <TextField
          label="Email"
          placeholder="Enter your email"
          keyboardType="email-address"
          autoCapitalize="none"
          style={{ width: "100%", marginBottom: 20 }}
          textToTheLeft
        />
      </View>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
    width: "100%",
    height: "100%",
    justifyContent: "center",
    alignItems: "center",
  },
  container: {
    justifyContent: "flex-start",
    alignItems: "flex-start",
    marginHorizontal: 20,
    padding: 20,
  },
});
