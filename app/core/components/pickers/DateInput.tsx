import DateTimePicker from "@react-native-community/datetimepicker";
import React, { useState } from "react";
import {
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ViewStyle,
} from "react-native";
import { colors } from "../../../styles/colors";
import { textStyles } from "../../../styles/textStyles";
import { useStyles } from "../../../styles/theme";
import { hexWithOpacity } from "../../utils/helpers";

type Props = {
  label?: string;
  value?: string; // ISO date string
  onDateChange: (date: string) => void;
  minimumDate?: Date;
  maximumDate?: Date;
  errorMessage?: string;
  placeholder?: string;
  style?: ViewStyle;
  disabled?: boolean;
  compact?: boolean;
};

export const DateInput = ({
  label,
  value,
  onDateChange,
  minimumDate,
  maximumDate,
  errorMessage,
  placeholder = "Select date",
  style,
  disabled = false,
  compact = false,
}: Props) => {
  const [showPicker, setShowPicker] = useState(false);
  const theme = useStyles();

  const handleDateChange = (_event: any, selectedDate?: Date) => {
    if (Platform.OS === "android") {
      setShowPicker(false);
    }
    if (selectedDate) {
      const formattedDate = selectedDate.toISOString().split("T")[0];
      onDateChange(formattedDate);
    }
  };

  const formatDateForDisplay = (dateString: string) => {
    if (!dateString) return "";
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: compact ? "short" : "long",
      day: "numeric",
    });
  };

  return (
    <View style={[styles.container, style]}>
      {label && <Text style={styles.label}>{label}</Text>}

      {(Platform.OS === "ios" || showPicker) && (
        <DateTimePicker
          value={new Date(value || Date.now())}
          mode="date"
          display={Platform.OS === "ios" ? "compact" : "default"}
          onChange={handleDateChange}
          minimumDate={minimumDate}
          maximumDate={maximumDate}
          themeVariant="light"
          style={
            compact && Platform.OS === "ios" ? styles.compactPicker : undefined
          }
        />
      )}

      {Platform.OS === "android" && !showPicker && (
        <TouchableOpacity
          style={[
            styles.dateButton,
            compact && styles.dateButtonCompact,
            { borderColor: theme.colors.primary },
            disabled && styles.dateButtonDisabled,
          ]}
          onPress={() => !disabled && setShowPicker(true)}
          disabled={disabled}
        >
          <Text
            style={[
              textStyles.body,
              compact && textStyles.small,
              { color: value ? theme.colors.primary : colors.medium },
            ]}
          >
            {value ? formatDateForDisplay(value) : placeholder}
          </Text>
        </TouchableOpacity>
      )}

      {errorMessage && <Text style={styles.errorText}>{errorMessage}</Text>}
    </View>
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
  dateButton: {
    padding: 16,
    backgroundColor: colors.light,
    borderRadius: 10,
    borderWidth: 2,
    alignItems: "center",
    minHeight: 60,
    justifyContent: "center",
  },
  dateButtonCompact: {
    padding: 12,
    minHeight: 45,
  },
  dateButtonDisabled: {
    opacity: 0.5,
  },
  compactPicker: {
    alignSelf: "flex-start",
  },
  errorText: {
    ...textStyles.small,
    color: colors.error,
    marginTop: 5,
  },
});
