import { NavigationContainer } from "@react-navigation/native";
import { StatusBar } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { useLoadFonts } from "./core/utils/useLoadFonts";
import { AppStack } from "./navigation/AppStack";
import { sharedStyles } from "./styles/sharedStyles";

export default function App() {
  useLoadFonts();
  return (
    <GestureHandlerRootView style={sharedStyles.flex1}>
      <NavigationContainer>
        <StatusBar
          barStyle={"dark-content"}
          translucent
          backgroundColor={"transparent"}
        />
        <AppStack />
      </NavigationContainer>
    </GestureHandlerRootView>
  );
}
