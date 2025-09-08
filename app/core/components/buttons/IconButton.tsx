import { StyleSheet, TouchableOpacity, ViewStyle } from "react-native";
import { colors } from "../../../styles/colors";
import { SVGName, ThemeSVG } from "../ThemeSVG";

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
  backgroundCircleVisible?: boolean;
};

export const IconButton = (props: Props) => {
  const size = props.size;

  return (
    <TouchableOpacity
      disabled={props.disabled}
      style={[
        styles.container,
        {
          backgroundColor: props.backgroundFilled
            ? props.bgColor ?? colors.primary
            : "transparent",
          height: Math.min(48, size * 2),
          width: Math.min(48, size * 2),
        },
        props.containerStyle,
      ]}
      onPress={props.onPress}
    >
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
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 100,
  },
});
