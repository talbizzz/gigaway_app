import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { MainButton } from "../../../core/components/buttons/MainButton";
import { TextButton } from "../../../core/components/buttons/TextButton";
import Header from "../../../core/components/Header";
import { TextField } from "../../../core/components/textInput/TextField";
import { hexWithOpacity } from "../../../core/utils/helpers";
import { AuthenticationStackParams } from "../../../navigation/AuthenticationStack";
import { colors } from "../../../styles/colors";
import { textStyles } from "../../../styles/textStyles";
import { useHandleUserRegistration } from "../utils/useHandleUserRegistration";

/**
 * Starts with one or more characters that are not whitespace or @.
 * Contains exactly one @ symbol.
 * Follows the @ symbol with one or more characters that are not whitespace or @.
 * Contains exactly one dot (.) after the domain part.
 * Ends with one or more characters that are not whitespace or @ after the dot.
 * @param email
 * @returns
 */
const emailCheck = (email: string) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

/**
 * Contains at least one digit (0-9).
 * Contains at least one lowercase letter (a-z).
 * Contains at least one uppercase letter (A-Z).
 * Contains at least one letter (either lowercase or uppercase).
 * Has a minimum length of 8 characters.
 * @param password
 * @returns
 */
const validatePassword = (password: string) => {
  const errors = [];
  if (password.length === 0) {
    return undefined;
  }
  if (!/(?=.*\d)/.test(password)) {
    errors.push("Password must contain at least one digit.");
  }
  if (!/(?=.*[a-z])/.test(password)) {
    errors.push("Password must contain at least one lowercase letter.");
  }
  if (!/(?=.*[A-Z])/.test(password)) {
    errors.push("Password must contain at least one uppercase letter.");
  }
  if (!/.{8,}/.test(password)) {
    errors.push("Password must be at least 8 characters long.");
  }

  return errors.length === 0 ? undefined : errors.join("\n");
};

export const RegistrationEmailScreen = () => {
  const navigation =
    useNavigation<NativeStackNavigationProp<AuthenticationStackParams>>();

  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [repeatPassword, setRepeatPassword] = useState("");
  const [repeatPasswordError, setRepeatPasswordError] = useState(false);
  const [emailError, setEmailError] = useState(false);
  const [passwordErrorMessage, setPasswordErrorMessage] = useState<
    string | undefined
  >(undefined);
  const { registerUser } = useHandleUserRegistration();

  const onRepeatPasswordChange = (text: string) => {
    setRepeatPassword(text);
    setRepeatPasswordError(false);
  };

  const onRepeatPasswordBlur = () => {
    if (password !== repeatPassword && repeatPassword.length > 0) {
      setRepeatPasswordError(true);
    } else {
      setRepeatPasswordError(false);
    }
  };

  const handleEmailChange = (text: string) => {
    setEmail(text);
    setEmailError(false);
  };

  const handleEmailBlur = () => {
    if (email.length > 0) {
      setEmailError(!emailCheck(email));
    }
  };

  const handleSwitchToSignIn = () => {
    navigation.navigate("LoginMethodScreen");
  };
  const handleRegisterUser = () => {
    console.log("Register user");
    if (
      emailCheck(email) &&
      password.length > 0 &&
      password === repeatPassword
    ) {
      registerUser(username, email, password);
    }
  };

  const handlePasswordChange = (text: string) => {
    setPassword(text);
    setPasswordErrorMessage("");
  };

  return (
    <>
      <Header
        firstButtonLeft={{
          iconName: "Back",
          primaryColor: colors.dark,
          onClick: () => {
            navigation.goBack();
          },
        }}
      />
      <View style={styles.container}>
        <View style={styles.headlineContainer}>
          <Text style={[textStyles.h1, styles.headlineText]}>Register</Text>
        </View>
        <View style={styles.formContainer}>
          <TextField
            value={username}
            onChangeText={setUsername}
            placeholder="johnDoe"
            label="Username"
            fieldWithBackground
            labelToTheLeft
          />
          <TextField
            value={email}
            onChangeText={handleEmailChange}
            onBlur={handleEmailBlur}
            placeholder="John@doe.com"
            label="Email"
            fieldWithBackground
            labelToTheLeft
            errorMessage={emailError ? "Invalid email" : undefined}
            keyboardType="email-address"
          />
          <TextField
            value={password}
            onChangeText={handlePasswordChange}
            placeholder="**********"
            onBlur={() => setPasswordErrorMessage(validatePassword(password))}
            label="Password"
            fieldWithBackground
            labelToTheLeft
            secureTextEntry
            enableShowPassword
            errorMessage={passwordErrorMessage}
          />
          <TextField
            value={repeatPassword}
            onChangeText={onRepeatPasswordChange}
            onBlur={onRepeatPasswordBlur}
            placeholder="**********"
            label="Repeat password"
            fieldWithBackground
            labelToTheLeft
            secureTextEntry
            enableShowPassword
            errorMessage={
              repeatPasswordError ? "Passwords do not match" : undefined
            }
          />
        </View>
        <View style={styles.nextButtonsContainer}>
          <TextButton
            title="Already have an account? Sign in"
            onPress={handleSwitchToSignIn}
            color={hexWithOpacity(colors.dark, 1)}
          />
          <MainButton
            title="Create an account"
            onPress={handleRegisterUser}
            bordersRounded
          />
        </View>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    height: "100%",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    paddingTop: 80,
    gap: 40,
  },
  headlineContainer: {
    justifyContent: "center",
    alignItems: "center",
  },
  headlineText: {
    color: colors.primary,
  },
  formContainer: {
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 40,
  },
  nextButtonsContainer: {
    justifyContent: "center",
    alignItems: "center",
  },
});
