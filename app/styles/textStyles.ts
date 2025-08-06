import { StyleSheet, TextStyle } from "react-native";
import { colors } from "./colors";

export type TextStyles = {
  h1: TextStyle;
  h2: TextStyle;
  h3: TextStyle;
  h4: TextStyle;
  body: TextStyle;
  small: TextStyle;
  mini: TextStyle;
  button: TextStyle;
  numbers: TextStyle;
};

const loraBold = "Lora_700Bold";
const barlowBold = "Barlow_700Bold";
const ubuntu = "Ubuntu_400Regular";
const ubuntuBold = "Ubuntu_700Bold";

export const textStyles = StyleSheet.create<TextStyles>({
  h1: {
    fontFamily: loraBold,
    fontSize: 28,
    fontWeight: "normal", // Use normal with the bold font family
    fontStyle: "normal",
    lineHeight: 32,
    letterSpacing: 0,
    color: colors.dark,
  },
  h2: {
    fontFamily: loraBold,
    fontSize: 24,
    fontWeight: "normal", // Use normal with the bold font family
    fontStyle: "normal",
    lineHeight: 30,
    letterSpacing: 0,
    color: colors.dark,
  },
  h3: {
    fontFamily: ubuntuBold,
    fontSize: 18,
    fontWeight: "normal", // Use normal with the bold font family
    fontStyle: "normal",
    lineHeight: 22,
    letterSpacing: 0,
    color: colors.dark,
  },
  h4: {
    fontFamily: ubuntuBold,
    fontSize: 16,
    fontWeight: "normal", // Use normal with the bold font family
    fontStyle: "normal",
    lineHeight: 24,
    letterSpacing: 0,
    color: colors.dark,
  },
  body: {
    fontFamily: ubuntu,
    fontSize: 16,
    fontWeight: "normal",
    fontStyle: "normal",
    lineHeight: 22,
    letterSpacing: 0,
    color: colors.dark,
  },
  small: {
    fontFamily: ubuntu,
    fontSize: 14,
    fontWeight: "normal",
    fontStyle: "normal",
    lineHeight: 20,
    letterSpacing: 0,
    color: colors.dark,
  },
  smallCondensed: {
    fontFamily: ubuntu,
    fontSize: 14,
    fontWeight: "normal",
    fontStyle: "normal",
    lineHeight: 20,
    letterSpacing: 0,
    color: colors.dark,
  },
  mini: {
    fontFamily: ubuntu,
    fontSize: 12,
    fontWeight: "normal",
    fontStyle: "normal",
    lineHeight: 14,
    letterSpacing: 0,
    color: colors.dark,
  },
  button: {
    fontFamily: ubuntuBold,
    fontSize: 15,
    fontWeight: "normal", // Use normal with the bold font family
    fontStyle: "normal",
    lineHeight: 20,
    letterSpacing: 0,
    color: colors.dark,
  },
  numbers: {
    fontFamily: barlowBold,
    fontSize: 16,
    fontWeight: "normal", // Use normal with the bold font family
    fontStyle: "normal",
    letterSpacing: 0,
    color: colors.dark,
  },
});
