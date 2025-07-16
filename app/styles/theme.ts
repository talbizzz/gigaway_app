import { colors } from "./colors";
import { TextStyles, textStyles } from "./textStyles";

export interface ExtendedTheme {
  dark: boolean;
  colors: {
    primary: string;
    light: string;
    medium: string;
    dark: string;
    background: string;
    black: string;
    white: string;
    success: string;
    lightRed: string;
  };
  fontStyles: TextStyles;
}

const {
  primary,
  light,
  medium,
  dark,
  background,
  black,
  white,
  success,
  lightRed,
} = colors;

export const useStyles = () => {
  const CustomLightTheme: ExtendedTheme = {
    dark: false,
    colors: {
      primary: primary,
      light: light,
      medium: medium,
      dark: dark,
      background: background,
      black: black,
      white: white,
      success: success,
      lightRed: lightRed,
    },
    fontStyles: {
      h1: {
        ...textStyles.h1,
        color: dark,
      },
      h2: {
        ...textStyles.h2,
        color: dark,
      },
      h3: {
        ...textStyles.h3,
        color: dark,
      },
      h4: {
        ...textStyles.h4,
        color: dark,
      },
      body: {
        ...textStyles.body,
        color: dark,
      },
      small: {
        ...textStyles.small,
        color: dark,
      },
      mini: {
        ...textStyles.mini,
        color: dark,
      },
      button: {
        ...textStyles.button,
        color: dark,
      },
      numbers: {
        ...textStyles.numbers,
        color: black,
      },
    },
  };

  const CustomDarkTheme: ExtendedTheme = {
    ...CustomLightTheme,
    dark: true,
  };

  return CustomDarkTheme;
};
