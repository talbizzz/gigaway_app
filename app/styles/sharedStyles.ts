import { StyleSheet } from "react-native";
import { hexWithOpacity } from "../core/utils/helpers";
import { medium } from "./colors";

export const sharedStyles = StyleSheet.create({
  flex1: {
    flex: 1,
  },
  cardShadowSoft: {
    shadowColor: "#000",
    boxShadow: "0px 1px 8px 0px rgba(100, 120, 124, 0.2)",
  },
  cardShadowStrong: {
    shadowColor: "#000",
    boxShadow: "2px 4px 10px 3px rgba(100, 120, 124, 0.2)",
  },
  textShadow: {
    textShadowColor: "rgba(0, 0, 0, 0.25)",
    textShadowOffset: { width: 2, height: 4 },
    textShadowRadius: 8,
  },
  modalShadow: {
    shadowColor: "#000",
    boxShadow: "2px -4px 10px 3px rgba(0, 0, 0, 0.2)",
  },
  disabled: {
    opacity: 0.5,
  },
  dividerView: {
    height: 2,
    marginTop: 10,
    marginBottom: 10,
    width: "100%",
    backgroundColor: hexWithOpacity(medium, 0.1),
  },
  noMarginDividerView: {
    height: 2,
    width: "100%",
    backgroundColor: hexWithOpacity(medium, 0.1),
  },
  row: {
    flexDirection: "row",
    gap: 10,
    alignItems: "center",
  },
  rowNoGap: {
    flexDirection: "row",
    alignItems: "center",
  },
  textItalic: {
    fontStyle: "italic",
  },
});
