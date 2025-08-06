import React, { useState } from "react";
import {
  GestureResponderEvent,
  StyleProp,
  StyleSheet,
  TouchableOpacity,
  TouchableOpacityProps,
  ViewStyle,
} from "react-native";

type StyleFunction = (state: { pressed: boolean }) => StyleProp<ViewStyle>;

type Props = {
  style?: StyleProp<ViewStyle> | StyleFunction;
  onPress?: ((event: GestureResponderEvent) => void) | null;
  onLongPress?: ((event: GestureResponderEvent) => void) | null;
  disabled?: boolean | null;
  hitSlop?: number;
  delayLongPress?: number;
  children?: React.ReactNode;
} & Omit<
  TouchableOpacityProps,
  "style" | "onPress" | "onLongPress" | "disabled" | "children"
>;

export const CustomButton = (props: Props) => {
  const [isPressed, setIsPressed] = useState(false);

  const handlePress = (event: GestureResponderEvent) => {
    if (props.onPress && !props.disabled) {
      props.onPress(event);
    }
  };

  const handleLongPress = (event: GestureResponderEvent) => {
    if (props.onLongPress && !props.disabled) {
      props.onLongPress(event);
    }
  };

  const handlePressIn = () => {
    setIsPressed(true);
  };

  const handlePressOut = () => {
    setIsPressed(false);
  };

  // Handle both function-based and static styles
  const resolvedStyle =
    typeof props.style === "function"
      ? props.style({ pressed: isPressed })
      : props.style;

  return (
    <TouchableOpacity
      {...props}
      onPress={props.onPress ? handlePress : undefined}
      onLongPress={props.onLongPress ? handleLongPress : undefined}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      disabled={props.disabled || false}
      delayLongPress={props.delayLongPress || 500}
      hitSlop={props.hitSlop || 10}
      style={[resolvedStyle, props.disabled ? styles.disabled : {}]}
      activeOpacity={1}
    >
      {props.children}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  disabled: {
    opacity: 0.3,
  },
});
