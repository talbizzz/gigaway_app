import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { LoginScreen } from "../features/authentication/LoginScreen";
import { RegistrationScreen } from "../features/authentication/RegistrationScreen";

export type AuthenticationStackParams = {
  LoginScreen: undefined;
  RegistrationScreen: undefined;
};

const Stack = createNativeStackNavigator<AuthenticationStackParams>();

export const AuthenticationStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        orientation: "portrait_up",
      }}
    >
      <Stack.Screen name="LoginScreen" component={LoginScreen} />
      <Stack.Screen name="RegistrationScreen" component={RegistrationScreen} />
    </Stack.Navigator>
  );
};
