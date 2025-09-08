import React, { ForwardedRef, useState } from "react";
import {
  KeyboardTypeOptions,
  NativeSyntheticEvent,
  StyleSheet,
  Text,
  TextInput,
  TextInputFocusEventData,
  TextInputProps,
  View,
  ViewStyle,
} from "react-native";
import { colors } from "../../../styles/colors";
import { textStyles } from "../../../styles/textStyles";
import { hexWithOpacity } from "../../utils/helpers";
import { IconButton } from "../buttons/IconButton";
import { SVGName } from "../ThemeSVG";

export type TextFieldProps = {
  style?: ViewStyle;
  textToTheCenter?: boolean;
  onChangeText?: (text: string) => void;
  onClick?: () => void;
  value?: string;
  errorMessage?: string;
  enableShowPassword?: boolean;
  onSubmitEditing?: (e: any) => void;
  label?: string;
  labelToTheLeft?: boolean;
  icon?: SVGName;
  removeUnderline?: boolean;
  errorColor?: string;
  secureTextEntry?: boolean;
  fieldWithBackground?: boolean;
  backgroundColor?: string;
  disabled?: boolean;
} & TextInputProps;

export type keyboardType = KeyboardTypeOptions | undefined;

export const TextField = React.forwardRef(
  (props: TextFieldProps, ref: ForwardedRef<TextInput>) => {
    const [focused, setFocused] = useState(false);
    const [secure, setSecure] = useState(props.secureTextEntry);
    const showPressed = () => {
      if (props.enableShowPassword) {
        setSecure(!secure);
      }
    };
    const handleFocus = (e: NativeSyntheticEvent<TextInputFocusEventData>) => {
      setFocused(true);
      props.onFocus?.(e);
    };
    const handleBlur = (e: NativeSyntheticEvent<TextInputFocusEventData>) => {
      setFocused(false);
      props.onBlur?.(e);
    };
    const removeUnderline = props.removeUnderline || props.fieldWithBackground;
    return (
      <View
        style={[
          styles.container,
          props.style,
          props.disabled && { opacity: 0.3 },
        ]}
      >
        {props.label && (
          <View
            style={[
              styles.labelContainer,
              { alignSelf: props.labelToTheLeft ? "flex-start" : "center" },
            ]}
          >
            <Text style={[styles.labelText]}>{props.label}</Text>
          </View>
        )}
        <View style={styles.containerTextField}>
          <TextInput
            {...props}
            placeholderTextColor={hexWithOpacity(colors.dark, 0.2)}
            onPressIn={() => {
              if (props.onClick && !props.disabled) {
                props.onClick();
              }
            }}
            onFocus={handleFocus}
            onBlur={handleBlur}
            style={[
              styles.textField,
              props.textToTheCenter
                ? styles.textAlignCenter
                : styles.textAlignLeft,
              !removeUnderline && {
                ...styles.underline,
                borderBottomColor: focused
                  ? colors.primary
                  : hexWithOpacity(colors.medium, 0.6),
              },
              props.fieldWithBackground && {
                backgroundColor: hexWithOpacity(colors.light, 0.3),
                borderRadius: 10,
                height: 60,
              },
              props.multiline && {
                minHeight: 60,
              },
            ]}
            secureTextEntry={secure}
            value={props.value}
            onChangeText={(text) => {
              if (props.onChangeText) {
                props.onChangeText(text);
              }
            }}
            returnKeyType="done"
            ref={ref}
            onSubmitEditing={props.onSubmitEditing}
          />
          {props.secureTextEntry && (
            <IconButton
              icon={secure ? "Eye" : "EyeOff"}
              onPress={showPressed}
              size={24}
              containerStyle={styles.passwordIconContainer}
            />
          )}
        </View>

        {props.errorMessage && (
          <Text
            style={[
              props.textToTheCenter
                ? styles.textAlignCenter
                : styles.textAlignLeft,
              styles.errorMessage,
              { color: props.errorColor ?? colors.error },
            ]}
          >
            {props.errorMessage}
          </Text>
        )}
      </View>
    );
  }
);

const styles = StyleSheet.create({
  container: {
    paddingBottom: 10,
    display: "flex",
    flexDirection: "column",
    justifyContent: "flex-start",
    alignItems: "center",
    flex: 1,
  },
  containerTextField: {
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
  },
  textField: {
    ...textStyles.body,
    color: colors.dark,
    paddingHorizontal: 10,
    minHeight: 40,
    flex: 1,
  },
  underline: {
    borderBottomWidth: 2,
  },
  errorMessage: {
    width: "100%",
    ...textStyles.small,
    color: colors.error,
    alignSelf: "flex-start",
  },
  passwordIconContainer: {
    position: "absolute",
    right: 10,
  },
  labelContainer: {
    width: "100%",
  },
  textAlignLeft: {
    textAlign: "left",
  },
  textAlignCenter: {
    textAlign: "center",
  },
  labelText: {
    ...textStyles.mini,
    color: hexWithOpacity(colors.dark, 0.7),
  },
  image: {
    tintColor: colors.dark,
  },
});
