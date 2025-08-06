import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { AppWelcomeScreen } from "../features/authentication/screens/AppWelcomeScreen";
import { AuthenticationTypeScreen } from "../features/authentication/screens/AuthenticationTypeScreen";
import { LoginEmailScreen } from "../features/authentication/screens/LoginEmailScreen";
import { LoginMethodScreen } from "../features/authentication/screens/LoginMethodScreen";
import { RegistrationBirthdayScreen } from "../features/authentication/screens/RegistrationBirthdayScreen";
import { RegistrationEmailScreen } from "../features/authentication/screens/RegistrationEmailScreen";
import { RegistrationFamilyNameScreen } from "../features/authentication/screens/RegistrationFamilyNameScreen";
import { RegistrationMethodScreen } from "../features/authentication/screens/RegistrationMethodScreen";
import { RegistrationNameScreen } from "../features/authentication/screens/RegistrationNameScreen";
import { RegistrationPhoneNumberScreen } from "../features/authentication/screens/RegistrationPhoneNumberScreen";

export type AuthenticationStackParams = {
  RegistrationNameScreen: undefined;
  RegistrationFamilyNameScreen: undefined;
  RegistrationBirthdayScreen: undefined;
  RegistrationPhoneNumberScreen: undefined;
  RegistrationMethodScreen: undefined;
  RegistrationEmailScreen: undefined;
  AppWelcomeScreen: undefined;
  AuthenticationTypeScreen: undefined;
  LoginMethodScreen: undefined;
  LoginEmailScreen: undefined;
};

const Stack = createNativeStackNavigator<AuthenticationStackParams>();

export const AuthenticationStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        orientation: "portrait_up",
      }}
      initialRouteName="AppWelcomeScreen"
    >
      <Stack.Screen name="AppWelcomeScreen" component={AppWelcomeScreen} />
      <Stack.Screen name="LoginEmailScreen" component={LoginEmailScreen} />
      <Stack.Screen
        name="AuthenticationTypeScreen"
        component={AuthenticationTypeScreen}
      />
      <Stack.Screen name="LoginMethodScreen" component={LoginMethodScreen} />
      <Stack.Screen
        name="RegistrationNameScreen"
        component={RegistrationNameScreen}
      />
      <Stack.Screen
        name="RegistrationFamilyNameScreen"
        component={RegistrationFamilyNameScreen}
      />
      <Stack.Screen
        name="RegistrationBirthdayScreen"
        component={RegistrationBirthdayScreen}
      />
      <Stack.Screen
        name="RegistrationPhoneNumberScreen"
        component={RegistrationPhoneNumberScreen}
      />
      <Stack.Screen
        name="RegistrationMethodScreen"
        component={RegistrationMethodScreen}
      />
      <Stack.Screen
        name="RegistrationEmailScreen"
        component={RegistrationEmailScreen}
      />
    </Stack.Navigator>
  );
};
