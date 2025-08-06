import React, { useEffect, useState } from "react";
import { Animated, StyleSheet, View } from "react-native";
import { TextButton } from "../../../core/components/buttons/TextButton";
import { hexWithOpacity } from "../../../core/utils/helpers";
import { useAuthenticationNavigation } from "../../../navigation/utils/useHandleNavigation";
import { sharedStyles } from "../../../styles/sharedStyles";
import { useStyles } from "../../../styles/theme";
import { ImageBackgroundScreenWrapper } from "../components/ImageBackgroundScreenWrapper";

export const AuthenticationTypeScreen = () => {
  const navigation = useAuthenticationNavigation();
  const theme = useStyles();
  const onRegistrationClick = () => {
    navigation.navigate("RegistrationNameScreen");
  };
  const onSignInClick = () => {
    navigation.navigate("LoginMethodScreen");
  };

  const [bottomOpacity] = useState(new Animated.Value(0));

  useEffect(() => {
    Animated.timing(bottomOpacity, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
    }).start();
  }, []);

  return (
    <ImageBackgroundScreenWrapper>
      <Animated.View
        style={[sharedStyles.flexCenter, { opacity: bottomOpacity }]}
      >
        <View style={sharedStyles.flex1} />
        <View style={[styles.buttonsContainer, sharedStyles.flex1]}>
          <TextButton
            title={"Create an account"}
            onPress={onRegistrationClick}
            color={hexWithOpacity(theme.colors.white, 0.7)}
          />
          <TextButton
            title={"Sign in"}
            onPress={onSignInClick}
            color={hexWithOpacity(theme.colors.white, 0.7)}
          />
        </View>
      </Animated.View>
    </ImageBackgroundScreenWrapper>
  );
};

const styles = StyleSheet.create({
  buttonsContainer: {
    alignItems: "center",
    justifyContent: "center",
  },
});
