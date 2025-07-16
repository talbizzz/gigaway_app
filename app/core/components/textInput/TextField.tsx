import React, { ForwardedRef, useState } from "react";
import {
  Image,
  KeyboardTypeOptions,
  NativeSyntheticEvent,
  StyleSheet,
  Text,
  TextInput,
  TextInputFocusEventData,
  TextInputProps,
  TouchableOpacity,
  View,
  ViewStyle,
} from "react-native";
import { useStyles } from "../../../styles/theme";
import getAsset from "../../utils/getAsset";
import { hexWithOpacity } from "../../utils/helpers";
import { SVGName, ThemeSVG } from "../ThemeSVG";

type Props = {
  style?: ViewStyle;
  textToTheLeft?: boolean;
  onChangeText?: (text: string) => void;
  onClick?: () => void;
  value?: string;
  errorMessage?: string;
  enableShowPassword?: boolean;
  onSubmitEditing?: (e: any) => void;
  label?: string;
  ref?: any;
  icon?: SVGName;
  removeUnderline?: boolean;
  errorColor?: string;
  bottomSheetHandling?: boolean;
  disableKeyboardToolbar?: boolean;
} & TextInputProps;

export type keyboardType = KeyboardTypeOptions | undefined;

export const TextField = React.forwardRef(
  (props: Props, ref: ForwardedRef<TextInput>) => {
    const theme = useStyles();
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

    return (
      <View style={[styles.container, props.style]}>
        {props.label && (
          <View style={styles.labelContainer}>
            <Text
              style={[
                theme.fontStyles.mini,
                {
                  color: hexWithOpacity(theme.colors.medium, 0.6),
                },
              ]}
            >
              {props.label}
            </Text>
          </View>
        )}
        <View style={styles.containerTextField}>
          <TextInput
            editable={props.editable ?? true}
            {...props}
            placeholderTextColor={hexWithOpacity(theme.colors.dark, 0.2)}
            onPressIn={() => {
              if (props.onClick) {
                props.onClick();
              }
            }}
            onFocus={handleFocus}
            onBlur={handleBlur}
            style={[
              styles.textField,
              theme.fontStyles.body,
              { color: theme.colors.dark },
              props.textToTheLeft
                ? styles.textAlignLeft
                : styles.textAlignCenter,
              !props.removeUnderline && {
                ...styles.underline,
                borderBottomColor: focused
                  ? theme.colors.primary
                  : hexWithOpacity(theme.colors.medium, 0.6),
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
            {...(props.bottomSheetHandling ? {} : { ref })}
            onSubmitEditing={props.onSubmitEditing}
            disableFullscreenUI={props.disableKeyboardToolbar ?? false}
          />
          {props.secureTextEntry && (
            <TouchableOpacity
              onPress={showPressed}
              style={styles.iconContainer}
            >
              <Image
                style={{ tintColor: theme.colors.dark }}
                source={getAsset(secure ? "eye" : "eye_off")}
              />
            </TouchableOpacity>
          )}
          {props.icon && (
            <TouchableOpacity
              onPress={showPressed}
              style={styles.iconContainer}
            >
              <ThemeSVG name={props.icon} primaryColor={theme.colors.medium} />
            </TouchableOpacity>
          )}
        </View>

        {props.errorMessage && (
          <Text
            style={[
              props.textToTheLeft
                ? styles.textAlignLeft
                : styles.textAlignCenter,
              theme.fontStyles.small,
              styles.errorMessage,
              {
                color: props.errorColor ?? theme.colors.lightRed,
              },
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
    alignItems: "flex-start",
  },
  containerTextField: {
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
  },
  textField: {
    paddingHorizontal: 10,
    height: 40,
    flex: 1,
  },
  underline: {
    borderBottomWidth: 2,
  },
  errorMessage: {
    width: "100%",
    marginLeft: 20,
  },
  iconContainer: {
    position: "absolute",
    right: 10,
  },
  labelContainer: {
    marginLeft: 20,
    width: "100%",
  },
  textAlignLeft: {
    textAlign: "left",
  },
  textAlignCenter: {
    textAlign: "center",
  },
});
