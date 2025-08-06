import { useState } from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import { useStyles } from "../../styles/theme";
import { hexWithOpacity } from "../utils/helpers";
import { SVGName, ThemeSVG } from "./ThemeSVG";

type Props = {
  tabs: {
    name: string;
    iconName: SVGName;
  }[];
};

export const Tabs = (props: Props) => {
  const theme = useStyles();
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <View style={styles.container}>
      {props.tabs.map((tab, index) => (
        <>
          <TouchableOpacity
            key={index}
            style={[
              styles.tabContainer,
              {
                borderBottomWidth: index === activeIndex ? 2 : 0,
                borderBottomColor:
                  index === activeIndex
                    ? hexWithOpacity(theme.colors.medium, 0.3)
                    : "transparent",
              },
            ]}
            onPress={() => setActiveIndex(index)}
          >
            <ThemeSVG
              name={tab.iconName}
              width={index === activeIndex ? 28 : 24}
              height={index === activeIndex ? 28 : 24}
              primaryColor={
                index === activeIndex
                  ? theme.colors.background
                  : hexWithOpacity(theme.colors.medium, 0.7)
              }
              secondaryColor={
                index === activeIndex
                  ? hexWithOpacity(theme.colors.medium, 0.7)
                  : theme.colors.background
              }
            />
          </TouchableOpacity>
          {index < props.tabs.length - 1 && (
            <View
              style={[
                styles.dividerView,
                { backgroundColor: hexWithOpacity(theme.colors.medium, 0.1) },
              ]}
            />
          )}
        </>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 20,
  },
  tabContainer: {
    paddingVertical: 20,
    flex: 1,
    alignItems: "center",
  },
  dividerView: {
    width: 1,
    height: "40%",
    marginHorizontal: 20,
  },
});
