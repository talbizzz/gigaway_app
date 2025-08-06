import {
  BottomTabBarProps,
  createBottomTabNavigator,
} from "@react-navigation/bottom-tabs";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { JSX } from "react";
import { HomeScreen } from "../features/home/HomeScreen";
import { MarketplaceScreen } from "../features/marketplace/MarketplaceScreen";
import {
  ProfileScreen,
  ProfileScreenParams,
} from "../features/profile/ProfileScreen";
import { SearchScreen } from "../features/search/SearchScreen";
import { TabBarMenu } from "./components/TabBarMenu";
import { MainStackParams } from "./MainStack";

export type TabNavigatorParams = {
  HomeScreen: undefined;
  SearchScreen: undefined;
  ProfileScreen: ProfileScreenParams;
  MarketplaceScreen: undefined;
  ChatScreen: undefined;
};

const bottomTabNavigator = createBottomTabNavigator<TabNavigatorParams>();

type Props = NativeStackScreenProps<MainStackParams, "TabNavigator">;

export const TabNavigator = (_props: Props) => {
  const tabBarMenu = (props: JSX.IntrinsicAttributes & BottomTabBarProps) => (
    <TabBarMenu {...props} />
  );
  return (
    <bottomTabNavigator.Navigator
      screenOptions={{
        headerShown: false,
      }}
      tabBar={tabBarMenu}
    >
      <bottomTabNavigator.Screen name="HomeScreen" component={HomeScreen} />
      <bottomTabNavigator.Screen name="SearchScreen" component={SearchScreen} />
      <bottomTabNavigator.Screen
        name="MarketplaceScreen"
        component={MarketplaceScreen}
      />
      <bottomTabNavigator.Screen
        name="ProfileScreen"
        component={ProfileScreen}
      />
    </bottomTabNavigator.Navigator>
  );
};
