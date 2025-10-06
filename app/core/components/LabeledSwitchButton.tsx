import React from "react";
import { StyleSheet, Text, ViewStyle } from "react-native";
import { useStyles } from "../../styles/theme";
import { CustomButton } from "./buttons/CustomButton";
import { Switch } from "./Switch";

type Props = {
  isChecked: boolean;
  setIsChecked: (isChecked: boolean) => void;
  label: string;
  className?: string; // Can be removed if unused
  style?: ViewStyle; // Can be removed if unused
};

export const LabeledSwitchButton = (props: Props) => {
  const theme = useStyles();
  const toggleSwitch = () => {
    // Only vibrate when enabling
    props.setIsChecked(!props.isChecked);
  };

  return (
    <CustomButton
      onPress={toggleSwitch}
      style={[styles.container, props.style]}
    >
      <Switch isChecked={props.isChecked} />
      <Text style={[theme.fontStyles.small, { color: theme.colors.medium }]}>
        {props.label}
      </Text>
    </CustomButton>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: 15,
  },
});
