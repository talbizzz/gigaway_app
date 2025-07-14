import { useMemo } from "react";

export interface ThemeColors {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  text: string;
}

export const defaultTheme: ThemeColors = {
  primary: "#007AFF",
  secondary: "#5856D6",
  accent: "#FF9500",
  background: "#FFFFFF",
  text: "#000000",
};

export const darkTheme: ThemeColors = {
  primary: "#0A84FF",
  secondary: "#5E5CE6",
  accent: "#FF9F0A",
  background: "#000000",
  text: "#FFFFFF",
};

export const useTheme = (isDark: boolean = false): ThemeColors => {
  return useMemo(() => {
    return isDark ? darkTheme : defaultTheme;
  }, [isDark]);
};

export const useThemedSVGProps = (
  theme: ThemeColors,
  variant: "primary" | "secondary" | "accent" = "primary"
) => {
  return useMemo(() => {
    const colorMap = {
      primary: { primaryColor: theme.primary, secondaryColor: theme.secondary },
      secondary: {
        primaryColor: theme.secondary,
        secondaryColor: theme.primary,
      },
      accent: { primaryColor: theme.accent, secondaryColor: theme.primary },
    };

    return colorMap[variant];
  }, [theme, variant]);
};
