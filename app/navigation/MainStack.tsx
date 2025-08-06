import { createNativeStackNavigator } from "@react-navigation/native-stack";
import {
  CreateNewActivityScreen,
  CreateNewActivityScreenParams,
} from "../features/creation/CreateNewActivityScreen";
import { CreationScreen } from "../features/creation/CreationScreen";
import { TabNavigator, TabNavigatorParams } from "./TabNavigator";

export type MainStackParams = {
  TabNavigator: StackParams<TabNavigatorParams>;
  HomeScreen: undefined;
  CreationScreen: undefined;
  CreateNewActivityScreen: CreateNewActivityScreenParams;
};

const Stack = createNativeStackNavigator<MainStackParams>();

export type StackParams<T> = { screen: keyof T; params?: T[keyof T] };

export const MainStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        orientation: "portrait_up",
      }}
    >
      <Stack.Screen
        name="TabNavigator"
        component={TabNavigator}
        initialParams={{ screen: "HomeScreen" }}
      />
      <Stack.Screen name="CreationScreen" component={CreationScreen} />
      <Stack.Screen
        name="CreateNewActivityScreen"
        component={CreateNewActivityScreen}
      />
    </Stack.Navigator>
  );
};
