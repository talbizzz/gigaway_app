import { ReactNode, useEffect, useState } from "react";
import { Animated, ImageBackground, StyleSheet, View } from "react-native";
import getAsset from "../../../core/utils/getAsset";
import { hexWithOpacity } from "../../../core/utils/helpers";
import { colors } from "../../../styles/colors";

type ImageBackgroundScreenWrapperProps = {
  children?: ReactNode;
};

export const ImageBackgroundScreenWrapper = (
  props: ImageBackgroundScreenWrapperProps
) => {
  const backgroundOpacity = useState(new Animated.Value(0.1))[0]; // Start with slight opacity

  useEffect(() => {
    // Since we're using bundled assets, start background fade immediately
    Animated.timing(backgroundOpacity, {
      toValue: 1,
      duration: 400,
      useNativeDriver: true,
    }).start();
  }, []);

  return (
    <View style={styles.container}>
      {/* Fallback background - shows immediately */}
      <View style={styles.fallbackBackground} />

      {/* Main background image with loading optimization */}
      <Animated.View
        style={[styles.imageContainer, { opacity: backgroundOpacity }]}
      >
        <ImageBackground
          source={getAsset("authenticationBackground")}
          style={styles.image}
          resizeMode="cover"
        >
          <View style={styles.backgroundScreen} />
        </ImageBackground>
      </Animated.View>
      {props.children}
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: "100%",
    height: "100%",
  },
  fallbackBackground: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: colors.black, // Solid fallback color
  },
  imageContainer: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    flex: 1,
  },
  backgroundScreen: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: "100%",
    height: "100%",
    backgroundColor: hexWithOpacity(colors.black, 0.3),
  },
  image: {
    width: "100%",
    height: "100%",
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 30,
  },
  innerTopContainer: {
    position: "absolute",
    top: "30%",
    left: 0,
    right: 0,
    alignItems: "center",
    justifyContent: "center",
    zIndex: 5,
  },
  separatorContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: colors.white,
    marginTop: 5,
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
