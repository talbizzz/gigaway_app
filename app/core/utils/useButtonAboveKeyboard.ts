import { useKeyboard } from "@react-native-community/hooks";
import { useMemo } from "react";
import { Platform } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export const useButtonAboveKeyboard = (disabled?: boolean) => {
  const safe = useSafeAreaInsets();
  const { keyboardShown, keyboardHeight } = useKeyboard();
  const buttonBottom = useMemo(() => {
    return keyboardShown && !disabled
      ? keyboardHeight +
          (Platform.OS === "android" ? Math.max(safe.bottom, 30) : 5)
      : Math.max(safe.bottom, 20);
  }, [keyboardShown, disabled, keyboardHeight, safe.bottom]);

  return buttonBottom;
};
