import React from "react";
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ViewStyle,
} from "react-native";
import { colors } from "../../../styles/colors";
import { textStyles } from "../../../styles/textStyles";
import { hexWithOpacity } from "../../utils/helpers";

type Option<T> = {
  label: string;
  value: T;
};

type Props<T> = {
  options: Option<T>[];
  selectedValue?: T;
  onValueChange: (value: T) => void;
  label?: string;
  errorMessage?: string;
  style?: ViewStyle;
  disabled?: boolean;
};

export function SegmentedPicker<T extends string | number | boolean>({
  options,
  selectedValue,
  onValueChange,
  label,
  errorMessage,
  style,
  disabled = false,
}: Props<T>) {
  return (
    <View style={[styles.container, style]}>
      {label && <Text style={styles.label}>{label}</Text>}
      <View style={styles.optionsContainer}>
        {options.map((option, index) => (
          <TouchableOpacity
            key={index}
            style={[
              styles.optionButton,
              selectedValue === option.value && styles.optionButtonSelected,
              disabled && styles.optionButtonDisabled,
            ]}
            onPress={() => !disabled && onValueChange(option.value)}
            disabled={disabled}
          >
            <Text
              style={[
                styles.optionButtonText,
                selectedValue === option.value &&
                  styles.optionButtonTextSelected,
                disabled && styles.optionButtonTextDisabled,
              ]}
            >
              {option.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
      {errorMessage && <Text style={styles.errorText}>{errorMessage}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {},
  label: {
    ...textStyles.mini,
    color: hexWithOpacity(colors.dark, 0.7),
    marginBottom: 8,
  },
  optionsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  optionButton: {
    minWidth: "48%",
    padding: 15,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: colors.light,
    backgroundColor: colors.background,
    alignItems: "center",
  },
  optionButtonSelected: {
    borderColor: colors.primary,
    backgroundColor: hexWithOpacity(colors.primary, 0.1),
  },
  optionButtonDisabled: {
    opacity: 0.5,
  },
  optionButtonText: {
    ...textStyles.body,
    color: hexWithOpacity(colors.medium, 0.7),
  },
  optionButtonTextSelected: {
    color: colors.primary,
    fontWeight: "600",
  },
  optionButtonTextDisabled: {
    color: colors.medium,
  },
  errorText: {
    ...textStyles.small,
    color: colors.error,
    marginTop: 5,
  },
});
