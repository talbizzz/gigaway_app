import React from "react";
import { Animated, Pressable, StyleSheet, View } from "react-native";
import { useStyles } from "../../styles/theme";
import { hexWithOpacity } from "../utils/helpers";

type SwitchProps = {
  isChecked: boolean;
  setIsChecked?: (isChecked: boolean) => void;
  loading?: boolean;
};

export const Switch = ({ isChecked, setIsChecked, loading }: SwitchProps) => {
  const theme = useStyles();
  const handleToggle = () => {
    setIsChecked?.(!isChecked);
  };

  const Component = setIsChecked !== undefined ? Pressable : View;

  return (
    <View style={styles.wrapper}>
      <Component onPress={setIsChecked ? handleToggle : undefined}>
        <View
          style={[
            styles.slider,
            {
              backgroundColor: isChecked
                ? theme.colors.primary
                : hexWithOpacity(theme.colors.medium, 0.5),
            },
          ]}
        >
          <Animated.View
            style={[
              styles.knob,
              {
                backgroundColor: theme.colors.white,
                transform: [{ translateX: isChecked ? 24 : 0 }],
              },
            ]}
          />
        </View>
      </Component>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    minHeight: 48,
    minWidth: 48,
  },
  spinner: {
    width: 48,
    height: 24,
  },
  slider: {
    width: 48,
    height: 24,
    borderRadius: 16,
    justifyContent: "center",
    padding: 2,
    position: "relative",
  },
  knob: {
    width: 20,
    height: 20,
    borderRadius: 10,
    position: "absolute",
    left: 2,
    bottom: 2,
  },
});
