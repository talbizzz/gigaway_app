import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ViewStyle,
} from "react-native";
import { TouchableOpacityProps } from "react-native-gesture-handler";
import { CircleSnail } from "react-native-progress";
import { colors } from "../../../styles/colors";
import { textStyles } from "../../../styles/textStyles";
import { SVGName } from "../ThemeSVG";
import { IconButton } from "./IconButton";

export type MainButtonProps = {
  title: string;
  disabled?: boolean;
  loading?: boolean;
  textColor?: string;
  backgroundColor?: string;
  containerStyle?: ViewStyle | ViewStyle[];
  iconName?: SVGName;
  iconPrimaryColor?: string;
  iconSecondaryColor?: string;
  bordersRounded?: boolean;
} & TouchableOpacityProps;

export const MainButton = (props: MainButtonProps) => {
  return (
    <View style={[styles.container, props.containerStyle]}>
      <TouchableOpacity
        disabled={props.disabled}
        style={[
          {
            backgroundColor: props.backgroundColor
              ? props.backgroundColor
              : colors.primary,
            opacity: props.disabled ? 0.5 : 1,
          },
          styles.buttonContainer,
          {
            paddingLeft: props.iconName ? 10 : 20,
            borderRadius: props.bordersRounded ? 100 : 20,
          },
        ]}
        {...props}
      >
        <>
          {props.loading ? (
            <CircleSnail
              size={25}
              thickness={2}
              indeterminate={true}
              borderWidth={0}
              color={props.textColor ? props.textColor : colors.white}
            />
          ) : (
            <>
              {props.iconName && (
                <IconButton
                  icon={props.iconName}
                  primaryColor={props.iconPrimaryColor}
                  secondaryColor={props.iconSecondaryColor}
                  size={24}
                  disabled
                />
              )}
              <Text
                style={[
                  textStyles.button,
                  {
                    color: props.textColor ? props.textColor : colors.white,
                  },
                ]}
              >
                {props.title}
              </Text>
            </>
          )}
        </>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {},
  buttonContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    minWidth: 160,
    minHeight: 50,
    paddingRight: 20,
  },
});
