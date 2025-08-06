import { Barlow_700Bold } from "@expo-google-fonts/barlow";
import { Lora_700Bold } from "@expo-google-fonts/lora";
import { Ubuntu_400Regular, Ubuntu_700Bold } from "@expo-google-fonts/ubuntu";
import { useFonts } from "expo-font";

export const useLoadFonts = () => {
  const [fontsLoaded] = useFonts({
    Lora_700Bold,
    Barlow_700Bold,
    Ubuntu_400Regular,
    Ubuntu_700Bold,
  });

  if (!fontsLoaded) {
    return null; // or a loading spinner
  }
};
