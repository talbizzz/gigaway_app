import { Image } from "expo-image";
import { useState } from "react";
import { DimensionValue, StyleSheet, View } from "react-native";
import { CircleSnail } from "react-native-progress";
import { useStyles } from "../../styles/theme";
import { hexWithOpacity } from "../utils/helpers";

type Props = {
  uri: string;
  width: DimensionValue;
  height: DimensionValue;
  borderRadius?: number;
  backgroundColor?: string;
};

export const ImageComponent = (props: Props) => {
  const [loaded, setLoaded] = useState(false);
  const theme = useStyles();
  const handleLoadEnd = () => {
    setLoaded(true);
  };

  return (
    <>
      {!loaded && (
        <View style={styles.loadingContainer}>
          <CircleSnail
            color={hexWithOpacity(theme.colors.dark, 0.3)}
            size={100}
          />
        </View>
      )}
      <Image
        source={{ uri: props.uri }}
        style={[
          {
            width: props.width,
            height: props.height,
            backgroundColor: props.backgroundColor || "#f0f0f0",
            borderRadius: props.borderRadius,
          },
        ]}
        contentFit="contain"
        onLoadEnd={handleLoadEnd}
      />
    </>
  );
};

const styles = StyleSheet.create({
  loadingContainer: {
    position: "absolute",
    zIndex: 13,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
});
