import { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import { Route } from "@react-navigation/native";
import { Footer, IIcon } from "./Footer";

type Props = BottomTabBarProps;

export const TabBarMenu = (props: Props) => {
  const routes = props.state.routes;
  const currentIndex = props.state.index;

  const onTabBarButtonPressed = (route: Route<string>) => {
    props.navigation.navigate(route.name);
  };

  const items: Array<IIcon | undefined> = [
    {
      type: "tab",
      name: "Home",
      isActive: currentIndex === 0,
      onPress: () => onTabBarButtonPressed(routes[0]),
    },
    {
      type: "tab",
      name: "Search",
      isActive: currentIndex === 1,
      onPress: () => onTabBarButtonPressed(routes[1]),
    },
    {
      type: "cta",
      name: "Plus",
      onPress: () => props.navigation.navigate("CreationScreen"),
    },
    {
      type: "tab",
      name: "Marketplace",
      isActive: currentIndex === 2,
      onPress: () => onTabBarButtonPressed(routes[2]),
      // counter: unreadIntercomMessages,
    },
    {
      type: "tab",
      name: "Profile",
      isActive: currentIndex === 3,
      onPress: () => onTabBarButtonPressed(routes[3]),
    },
  ];

  return <Footer items={items} />;
};
