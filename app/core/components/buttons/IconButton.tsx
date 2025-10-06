import { StyleSheet, View, ViewStyle } from "react-native";
import { colors } from "../../../styles/colors";
import { SVGName, ThemeSVG } from "../ThemeSVG";
import { CustomButton } from "./CustomButton";

type Props = {
  icon: SVGName | undefined;
  size: number;
  primaryColor?: string;
  secondaryColor?: string;
  bgColor?: string;
  onPress?: () => void;
  backgroundFilled?: boolean;
  disabled?: boolean;
  containerStyle?: ViewStyle;
  backgroundView?: {
    backgroundColor: string;

    width?: number;
    height?: number;
    borderRadius?: number;
  };
};

export const IconButton = (props: Props) => {
  const size = props.size;
  const backgroundView = props.backgroundView;
  return (
    <CustomButton
      disabled={props.disabled}
      style={[
        styles.container,
        {
          backgroundColor: props.backgroundFilled
            ? props.bgColor ?? colors.primary
            : "transparent",
        },
        props.containerStyle,
      ]}
      onPress={props.onPress}
    >
      {backgroundView && (
        <View
          style={{
            ...styles.backgroundColor,
            width: backgroundView.width ?? size * 1.5,
            height: backgroundView.height ?? size * 1.5,
            borderRadius: backgroundView.borderRadius ?? (size * 1.5) / 2,
            backgroundColor: backgroundView.backgroundColor,
          }}
        />
      )}
      <ThemeSVG
        name={props.icon as SVGName}
        primaryColor={
          props.backgroundFilled
            ? props.primaryColor ?? colors.dark
            : props.primaryColor ?? colors.primary
        }
        secondaryColor={props.secondaryColor ?? colors.medium}
        width={size}
        height={size}
      />
    </CustomButton>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
    alignItems: "center",
    minHeight: 48,
    minWidth: 48,
  },
  backgroundColor: {
    position: "absolute",
  },
});
