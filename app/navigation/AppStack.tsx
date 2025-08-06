import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useHandleAuthenticationState } from "../features/authentication/utils/useHandleAuthenticationState";
import { useHandleLoadUser } from "../features/authentication/utils/useHandleLoadUser";
import { useMainStore } from "../store/mainStore";
import { getUserId } from "../store/userSlice";
import { AuthenticationStack } from "./AuthenticationStack";
import { MainStack } from "./MainStack";

export type AppStackParams = {
  MainStack: undefined;
  AuthenticationStack: undefined;
};

const Stack = createNativeStackNavigator<AppStackParams>();

export const AppStack = () => {
  const userInApp = useMainStore(getUserId);
  useHandleAuthenticationState();
  useHandleLoadUser();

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
