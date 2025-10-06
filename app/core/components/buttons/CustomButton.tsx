import React from "react";
import { Pressable, PressableProps, StyleSheet, ViewStyle } from "react-native";

export type CustomButtonProps = PressableProps & {
  style?: ViewStyle | (ViewStyle | undefined)[] | undefined;
  isBottomSheet?: boolean;
};

export const CustomButton = (props: CustomButtonProps) => {
  return (
    <Pressable
      {...props}
      style={({ pressed }) => [
        props.disabled ? styles.disabled : { opacity: pressed ? 0.5 : 1.0 },
        props.style,
      ]}
    >
      {props.children}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  disabled: {
    opacity: 0.5,
  },
});
