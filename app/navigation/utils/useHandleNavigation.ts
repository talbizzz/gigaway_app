import { NavigationProp, useNavigation } from "@react-navigation/native";
import { AuthenticationStackParams } from "../AuthenticationStack";
import { MainStackParams } from "../MainStack";

// Dedicated hooks for specific navigation stacks
export const useAuthenticationNavigation = () => {
  return useNavigation<NavigationProp<AuthenticationStackParams>>();
};

export const useMainNavigation = () => {
  return useNavigation<NavigationProp<MainStackParams>>();
};
