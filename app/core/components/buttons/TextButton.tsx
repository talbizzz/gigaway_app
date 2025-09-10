import React from "react";
import {
  StyleSheet,
  Text,
  TextStyle,
  TouchableOpacity,
  TouchableOpacityProps,
} from "react-native";
import { colors } from "../../../styles/colors";
import { sharedStyles } from "../../../styles/sharedStyles";
import { textStyles } from "../../../styles/textStyles";
import { SVGName } from "../ThemeSVG";
import { IconButton } from "./IconButton";

type Props = {
  title: string;
  loading?: boolean;
  color?: string;
  icon?: SVGName;
  textStyle?: TextStyle;
  iconSize?: number;
  underline?: boolean;
  noPadding?: boolean;
} & TouchableOpacityProps;

export const TextButton = (props: Props) => {
  return (
    <TouchableOpacity
      {...props}
      disabled={props.loading || props.disabled}
      style={[
        styles.container,
        props.style,
        props.loading || props.disabled ? styles.disabled : null,
        props.noPadding ? { paddingHorizontal: 0, paddingVertical: 0 } : null,
      ]}
    >
      <Text
        style={[
          textStyles.button,
          styles.text,
          props.textStyle,
          props.color ? { color: props.color } : { color: colors.white },
          props.underline
            ? {
                ...sharedStyles.textUnderlined,
                borderBottomColor: props.color ? props.color : colors.white,
              }
            : null,
        ]}
      >
        {props.title}
      </Text>
      {props.icon && (
        <IconButton
          icon={props.icon}
          size={props.iconSize ?? 20}
          primaryColor={props.color}
          disabled
        />
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    minHeight: 50,
    borderRadius: 50,
    justifyContent: "center",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    gap: 10,
  },
  text: {
    textAlign: "center",
  },
  disabled: { opacity: 0.3 },
});
