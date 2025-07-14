import { View } from "react-native";
import { ThemeSVG } from "./core/components/ThemeSVG";

export default function App() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#f0f0f0",
      }}
    >
      <ThemeSVG
        name="ArrowRight"
        width={100}
        height={100}
        primaryColor="blue"
        secondaryColor="red"
      />
      <ThemeSVG name="ArrowRight" width={100} height={100} primaryColor="red" />
    </View>
  );
}
