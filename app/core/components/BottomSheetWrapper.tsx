import React, { ReactNode, useCallback } from "react";
import { StyleSheet, View } from "react-native";

import BottomSheet, { BottomSheetScrollView } from "@gorhom/bottom-sheet";
import { useNavigation } from "@react-navigation/native";
import { sharedStyles } from "../../styles/sharedStyles";
import { useStyles } from "../../styles/theme";
import { hexWithOpacity } from "../utils/helpers";
import { useButtonAboveKeyboard } from "../utils/useButtonAboveKeyboard";
import Header from "./Header";

type Props = {
  children?: ReactNode;
  scrollDisabled?: boolean;
  onClose?: () => void;
  handleScroll?: (event: any) => void;
  containerStyle?: object;
  contentContainerStyle?: object;
  footerComponent?: ReactNode;
};

export const BottomSheetWrapper = ({
  children,
  scrollDisabled,
  onClose,
  handleScroll,
  containerStyle,
  contentContainerStyle,
  footerComponent,
}: Props) => {
  const navigation = useNavigation();
  const theme = useStyles();
  const buttonBottom = useButtonAboveKeyboard();

  const handleSheetChanges = useCallback(
    (index: number) => {
      if (index === -1) {
        navigation.goBack();
        if (onClose) {
          onClose();
        }
      }
    },
    [navigation]
  );
  return (
    <>
      <BottomSheet
        index={0}
        snapPoints={["85%", "95%"]}
        style={[sharedStyles.radiusTop20]}
        containerStyle={[
          { backgroundColor: hexWithOpacity(theme.colors.black, 0.5) },
        ]}
        enablePanDownToClose
        handleComponent={null}
        onChange={handleSheetChanges}
        enableDynamicSizing={false}
      >
        <Header
          firstButtonLeft={{
            iconName: "Back",
            onClick: () => {
              navigation.goBack();
              if (onClose) {
                onClose();
              }
            },
            primaryColor: theme.colors.medium,
          }}
          noSafeArea
          style={{
            paddingBottom: 10,
            paddingTop: 10,
          }}
        />
        <BottomSheetScrollView
          scrollEnabled={!scrollDisabled}
          onScroll={handleScroll}
          style={[containerStyle, { backgroundColor: theme.colors.background }]}
          contentContainerStyle={[
            styles.paddingBottom,
            styles.paddingTop,
            contentContainerStyle,
          ]}
        >
          {children}
        </BottomSheetScrollView>
      </BottomSheet>
      {footerComponent && (
        <View
          style={[
            styles.footer,
            sharedStyles.shadow,
            {
              backgroundColor: theme.colors.background,
              borderTopColor: theme.colors.light,
              paddingBottom: 10 + buttonBottom,
            },
          ]}
        >
          {footerComponent}
        </View>
      )}
    </>
  );
};

const styles = StyleSheet.create({
  paddingBottom: {
    paddingBottom: 200,
  },
  paddingTop: {
    paddingTop: 60,
  },
  footer: {
    width: "100%",
    borderTopWidth: 1,
    position: "absolute",
    bottom: 0,

    opacity: 1,
    zIndex: 1,
    paddingTop: 10,
  },
  header: {
    width: "100%",
    borderBottomWidth: 1,
    opacity: 1,
    zIndex: 1,
    paddingTop: 40,
  },
});
