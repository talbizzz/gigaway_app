import React from "react";
import { StyleSheet, Text, ViewStyle } from "react-native";
import { useStyles } from "../../../styles/theme";
import { SVGName, ThemeSVG } from "../ThemeSVG";
import { CustomButton, CustomButtonProps } from "./CustomButton";

export type TextButtonProps = {
  title: string;
  loading?: boolean;
  color?: string;
  style?: ViewStyle;
  icon?: SVGName;
  underlined?: boolean;
  noPadding?: boolean;
} & CustomButtonProps;

export const TextButton = (props: TextButtonProps) => {
  const theme = useStyles();
  return (
    <CustomButton
      {...props}
      disabled={props.loading || props.disabled}
      style={[styles.container, props.style]}
    >
      <Text
        style={[
          props.underlined ? styles.textUnderline : null,
          theme.fontStyles.button,
          props.color ? { color: props.color } : { color: theme.colors.white },
          props.noPadding ? null : { marginHorizontal: 20 },
          styles.text,
        ]}
      >
        {props.title}
      </Text>
      {props.icon && (
        <ThemeSVG
          name={props.icon}
          width={20}
          height={20}
          primaryColor={props.color ?? theme.colors.white}
        />
      )}
    </CustomButton>
  );
};

const styles = StyleSheet.create({
  container: {
    minHeight: 50,
    borderRadius: 50,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
  },
  text: {
    textAlign: "center",
  },
  disabled: { opacity: 0.3 },
  textUnderline: { textDecorationLine: "underline" },
});
