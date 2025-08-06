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

type Option = {
  label: string;
  value: string;
  checked: boolean;
};

type Props = {
  options: Option[];
  onOptionChange: (value: string, checked: boolean) => void;
  label?: string;
  style?: ViewStyle;
  disabled?: boolean;
  checkboxStyle?: "rounded" | "square";
};

export const CheckboxGroup = ({
  options,
  onOptionChange,
  label,
  style,
  disabled = false,
  checkboxStyle = "rounded",
}: Props) => {
  return (
    <View style={[styles.container, style]}>
      {label && <Text style={styles.label}>{label}</Text>}
      <View style={styles.optionsContainer}>
        {options.map((option, index) => (
          <CheckboxItem
            key={index}
            label={option.label}
            checked={option.checked}
            onPress={(checked) => onOptionChange(option.value, checked)}
            disabled={disabled}
            checkboxStyle={checkboxStyle}
          />
        ))}
      </View>
    </View>
  );
};

type CheckboxItemProps = {
  label: string;
  checked: boolean;
  onPress: (checked: boolean) => void;
  disabled?: boolean;
  checkboxStyle?: "rounded" | "square";
  style?: ViewStyle;
};

export const CheckboxItem = ({
  label,
  checked,
  onPress,
  disabled = false,
  checkboxStyle = "rounded",
  style,
}: CheckboxItemProps) => {
  return (
    <TouchableOpacity
      style={[styles.checkboxContainer, disabled && styles.disabled, style]}
      onPress={() => !disabled && onPress(!checked)}
      disabled={disabled}
    >
      <View
        style={[
          styles.checkbox,
          checkboxStyle === "square" && styles.checkboxSquare,
          checked && styles.checkboxChecked,
          disabled && styles.checkboxDisabled,
        ]}
      >
        {checked && <Text style={styles.checkmark}>✓</Text>}
      </View>
      <Text
        style={[styles.checkboxLabel, disabled && styles.checkboxLabelDisabled]}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 8,
  },
  label: {
    ...textStyles.mini,
    color: hexWithOpacity(colors.dark, 0.7),
    marginBottom: 8,
  },
  optionsContainer: {
    gap: 15,
  },
  checkboxContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: colors.medium,
    backgroundColor: colors.background,
    alignItems: "center",
    justifyContent: "center",
  },
  checkboxSquare: {
    borderRadius: 4,
  },
  checkboxChecked: {
    borderColor: colors.primary,
    backgroundColor: colors.primary,
  },
  checkboxDisabled: {
    opacity: 0.5,
  },
  checkmark: {
    color: colors.white,
    fontSize: 16,
    fontWeight: "bold",
  },
  checkboxLabel: {
    ...textStyles.body,
    color: colors.dark,
    flex: 1,
  },
  checkboxLabelDisabled: {
    color: colors.medium,
  },
  disabled: {
    opacity: 0.5,
  },
});
