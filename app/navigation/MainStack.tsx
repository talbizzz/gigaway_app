import { createNativeStackNavigator } from "@react-navigation/native-stack";
import {
  CreateNewActivityScreen,
  CreateNewActivityScreenParams,
} from "../features/creation/CreateNewActivityScreen";
import { CreationScreen } from "../features/creation/CreationScreen";
import {
  CommentsScreen,
  CommentsScreenParams,
} from "../features/profile/components/CommentsScreen";
import {
  UsersScreen,
  UsersScreenParams,
} from "../features/profile/UsersScreen";
import {
  EditUserSingleInfoScreen,
  EditUserSingleInfoScreenParams,
} from "../features/settings/EditUserSingleInfoScreen";
import { ProfileSettingsScreen } from "../features/settings/ProfileSettingsScreen";
import { TabNavigator, TabNavigatorParams } from "./TabNavigator";

export type MainStackParams = {
  TabNavigator: StackParams<TabNavigatorParams>;
  HomeScreen: undefined;
  CreationScreen: undefined;
  CreateNewActivityScreen: CreateNewActivityScreenParams;
  CommentsScreen: CommentsScreenParams;
  ProfileSettingsScreen: undefined;
  EditUserSingleInfoScreen: EditUserSingleInfoScreenParams;
  UsersScreen: UsersScreenParams;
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
      <Stack.Screen
        name="CreationScreen"
        component={CreationScreen}
        options={{
          presentation: "transparentModal",
        }}
      />
      <Stack.Screen
        name="CreateNewActivityScreen"
        component={CreateNewActivityScreen}
      />
      <Stack.Screen
        name="CommentsScreen"
        component={CommentsScreen}
        options={() => ({
          presentation: "transparentModal",
          animation: "fade",
        })}
      />
      <Stack.Screen
        name="ProfileSettingsScreen"
        component={ProfileSettingsScreen}
      />
      <Stack.Screen
        name="EditUserSingleInfoScreen"
        component={EditUserSingleInfoScreen}
      />
      <Stack.Screen name="UsersScreen" component={UsersScreen} />
    </Stack.Navigator>
  );
};
