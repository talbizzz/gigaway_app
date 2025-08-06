import { NavigationProp, useNavigation } from "@react-navigation/native";
import React, { useEffect, useState } from "react";
import { Animated, StyleSheet, Text, View } from "react-native";
import { MainButton } from "../../../core/components/buttons/MainButton";
import { hexWithOpacity } from "../../../core/utils/helpers";
import { AuthenticationStackParams } from "../../../navigation/AuthenticationStack";
import { colors } from "../../../styles/colors";
import { sharedStyles } from "../../../styles/sharedStyles";
import { textStyles } from "../../../styles/textStyles";
import { useStyles } from "../../../styles/theme";
import { ImageBackgroundScreenWrapper } from "../components/ImageBackgroundScreenWrapper";

export const AppWelcomeScreen = () => {
  const [showHeadline, setShowHeadline] = useState(false);
  const [showNextButton, setShowNextButton] = useState(false);
  const theme = useStyles();

  const navigation = useNavigation<NavigationProp<AuthenticationStackParams>>();

  const headlineOpacity = useState(new Animated.Value(0))[0];
  const buttonOpacity = useState(new Animated.Value(0))[0];
  useEffect(() => {
    // Start showing content immediately
    const showContentTimer = setTimeout(() => {
      setShowHeadline(true);
      Animated.timing(headlineOpacity, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }).start();
    }, 300);

    const showButtonTimer = setTimeout(() => {
      setShowNextButton(true);
      Animated.timing(buttonOpacity, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }).start();
    }, 600);

    return () => {
      clearTimeout(showContentTimer);
      clearTimeout(showButtonTimer);
    };
  }, []);

  const handleNext = () => {
    navigation.navigate("AuthenticationTypeScreen");
  };

  return (
    <ImageBackgroundScreenWrapper>
      {showHeadline && (
        <Animated.View
          style={[styles.innerTopContainer, { opacity: headlineOpacity }]}
        >
          <Text
            style={[
              textStyles.h1,
              sharedStyles.textCenter,
              { color: hexWithOpacity(theme.colors.white, 0.8) },
            ]}
          >
            GigAway
          </Text>
          <Text
            style={[
              textStyles.h2,
              sharedStyles.textCenter,
              { color: hexWithOpacity(theme.colors.white, 0.8) },
            ]}
          >
            Connect. Create. GigAway.
          </Text>
        </Animated.View>
      )}
      {showNextButton && (
        <Animated.View
          style={[styles.innerBottomContainer, { opacity: buttonOpacity }]}
        >
          <View style={styles.buttonsContainer}>
            <MainButton title={"Next"} onPress={handleNext} />
          </View>
        </Animated.View>
      )}
    </ImageBackgroundScreenWrapper>
  );
};

const styles = StyleSheet.create({
  innerTopContainer: {
    position: "absolute",
    top: "30%",
    left: 0,
    right: 0,
    alignItems: "center",
    justifyContent: "center",
    zIndex: 5,
  },
  text: {
    color: colors.white,
    textAlign: "center",
  },
  innerBottomContainer: {
    position: "absolute",
    bottom: "15%",
    left: 0,
    right: 0,
    alignItems: "center",
    justifyContent: "center",
    zIndex: 5,
  },
  buttonsContainer: {
    display: "flex",
    alignItems: "stretch",
    justifyContent: "center",
    gap: 10,
  },
});
