import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { MainButton } from "../../../core/components/buttons/MainButton";
import { TextButton } from "../../../core/components/buttons/TextButton";
import Header from "../../../core/components/Header";
import { TextField } from "../../../core/components/textInput/TextField";
import { ViewContainer } from "../../../core/components/ViewContainer";
import { hexWithOpacity } from "../../../core/utils/helpers";
import { useAuthenticationNavigation } from "../../../navigation/utils/useHandleNavigation";
import { colors } from "../../../styles/colors";
import { textStyles } from "../../../styles/textStyles";
import { useHandleUserLogin } from "../utils/useHandleUserLogin";

export const LoginEmailScreen = () => {
  const navigation = useAuthenticationNavigation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { handleLoginUser } = useHandleUserLogin();

  const handleSwitchToSignUp = () => {
    navigation.navigate("RegistrationNameScreen");
  };
  const handleLogin = async () => {
    if (email.length > 0 && password.length > 0) {
      await handleLoginUser(email, password);
    }
  };

  return (
    <ViewContainer>
      <Header
        firstButtonLeft={{
          iconName: "Back",
          primaryColor: colors.dark,
          onClick: () => {
            navigation.goBack();
          },
        }}
      />
      <View style={styles.headlineContainer}>
        <Text style={[textStyles.h1, styles.headlineText]}>Login</Text>
        <Text style={[textStyles.h3, styles.headlineText]}>Welcome back</Text>
      </View>
      <View style={styles.formContainer}>
        <TextField
          value={email}
          onChangeText={setEmail}
          placeholder="John@doe.com"
          label="Email"
          textToTheCenter
          fieldWithBackground
          labelToTheLeft
          keyboardType="email-address"
        />
        <TextField
          value={password}
          onChangeText={setPassword}
          placeholder="**********"
          label="Password"
          textToTheCenter
          fieldWithBackground
          labelToTheLeft
          secureTextEntry
          enableShowPassword
          errorMessage={""}
        />
      </View>
      <View style={styles.nextButtonsContainer}>
        <TextButton
          title="No account yet? Sign up"
          onPress={handleSwitchToSignUp}
          color={hexWithOpacity(colors.dark, 1)}
        />
        <MainButton title="Login" onPress={handleLogin} bordersRounded />
      </View>
    </ViewContainer>
  );
};

const styles = StyleSheet.create({
  headlineContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingTop: 40,
    gap: 20,
  },
  headlineText: {
    color: colors.primary,
  },
  formContainer: {
    flex: 2,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 40,
  },
  nextButtonsContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
