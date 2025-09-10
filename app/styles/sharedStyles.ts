import { StyleSheet } from "react-native";

export const sharedStyles = StyleSheet.create({
  flex1: {
    flex: 1,
  },
  flexStart: {
    flex: 1,
    justifyContent: "flex-start",
  },
  flexEnd: {
    flex: 1,
    justifyContent: "flex-end",
  },
  flexCenter: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  radiusTop20: {
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    overflow: "hidden",
  },
  shadow: {
    // Shadow for iOS
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: -2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    // Shadow for Android
    elevation: 5,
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
    height: 1,
    marginVertical: 20,
    // marginHorizontal: 20,
  },
  noMarginDividerView: {
    height: 2,
    width: "100%",
  },
  gap0: {
    gap: 0,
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
  textCenter: {
    textAlign: "center",
  },
  textUnderlined: {
    borderBottomWidth: 1,
  },
  gap10: {
    gap: 10,
  },
  gap20: {
    gap: 20,
  },
  horizontalView: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    gap: 10,
  },
  marginHorizontal20: {
    marginHorizontal: 20,
  },
  paddingHorizontal20: {
    paddingHorizontal: 20,
  },
});
