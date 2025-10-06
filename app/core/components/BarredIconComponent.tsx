import { StyleSheet, Text, View } from "react-native";
import { useStyles } from "../../styles/theme";
import { SVGName, ThemeSVG } from "./ThemeSVG";

type Props = {
  iconName: SVGName;
  title: string;
};

export const BarredIconComponent = (props: Props) => {
  const theme = useStyles();

  return (
    <View style={[styles.emptyContainer]}>
      <View
        style={{
          ...styles.emptyIconContainer,
          borderColor: theme.colors.dark,
        }}
      >
        <ThemeSVG
          name={props.iconName}
          width={60}
          height={60}
          primaryColor={theme.colors.dark}
          secondaryColor={theme.colors.background}
        />
        <View
          style={[
            styles.barred,
            {
              backgroundColor: theme.colors.dark,
            },
          ]}
        />
      </View>
      <Text style={[theme.fontStyles.h4, { color: theme.colors.dark }]}>
        No {props.title}s uploaded yet
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  barred: {
    position: "absolute",
    height: 5,
    width: Math.sqrt(100 ** 2 + 100 ** 2),
    transform: [{ rotate: "-45deg" }],
    top: "80%",
    left: -20,
    right: -20,
  },
  emptyIconContainer: {
    margin: "auto",
    padding: 20,
    borderRadius: 100,
    borderWidth: 4,
    overflow: "hidden",
  },
  emptyContainer: {
    justifyContent: "center",
    alignItems: "center",
    gap: 20,
    padding: 20,
  },
});
