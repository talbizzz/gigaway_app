import React, { ForwardedRef, useState } from "react";
import {
  KeyboardTypeOptions,
  NativeSyntheticEvent,
  StyleSheet,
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

export type SearchBarProps = {
  style?: ViewStyle;
  icon?: SVGName;
} & TextInputProps;

export type keyboardType = KeyboardTypeOptions | undefined;

export const SearchBar = React.forwardRef(
  (props: SearchBarProps, ref: ForwardedRef<TextInput>) => {
    const [focused, setFocused] = useState(false);
    const handleFocus = (e: NativeSyntheticEvent<TextInputFocusEventData>) => {
      setFocused(true);
      props.onFocus?.(e);
    };
    const handleBlur = (e: NativeSyntheticEvent<TextInputFocusEventData>) => {
      setFocused(false);
      props.onBlur?.(e);
    };
    return (
      <View style={styles.containerTextField}>
        <TextInput
          {...props}
          placeholderTextColor={hexWithOpacity(colors.dark, 0.2)}
          onFocus={handleFocus}
          onBlur={handleBlur}
          style={[
            styles.textField,
            styles.textAlignLeft,
            {
              ...styles.underline,
              borderBottomColor: focused
                ? colors.primary
                : hexWithOpacity(colors.medium, 0.6),
            },
            props.multiline && {
              minHeight: 60,
            },
          ]}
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
        <IconButton
          icon={"Search"}
          size={24}
          containerStyle={styles.passwordIconContainer}
        />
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
