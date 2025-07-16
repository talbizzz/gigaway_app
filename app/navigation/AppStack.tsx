import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { AuthenticationStack } from "./AuthenticationStack";
import { MainStack } from "./MainStack";

export type AppStackParams = {
  MainStack: undefined;
  AuthenticationStack: undefined;
};

const Stack = createNativeStackNavigator<AppStackParams>();

export const AppStack = () => {
  const userInApp = false;

  const switchStack = () => {
    if (userInApp) {
      return <Stack.Screen name="MainStack" component={MainStack} />;
    } else {
      return (
        <Stack.Screen
          name="AuthenticationStack"
          component={AuthenticationStack}
        />
      );
    }
  };
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        orientation: "portrait_up",
      }}
    >
      {switchStack()}
    </Stack.Navigator>
  );
};
