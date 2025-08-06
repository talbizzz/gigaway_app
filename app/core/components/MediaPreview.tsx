import { useState } from "react";
import {
  Image,
  StyleSheet,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from "react-native";

type Props = {
  mediasUrls: string[];
};

export const MediaPreview = (props: Props) => {
  const { mediasUrls } = props;
  const [currentMainMediaIndex, setCurrentMainMediaIndex] = useState(0);
  const secondaryMedias = mediasUrls.filter(
    (_, index) => index !== currentMainMediaIndex
  );
  const { width, height } = useWindowDimensions();
  const mainMediaSize = width - 40;
  const secondaryMediaSize =
    secondaryMedias.length > 2
      ? (width - 40) / secondaryMedias.length -
        (secondaryMedias.length - 1) * 10
      : (width - 40) / 3;
  return (
    <View style={styles.container}>
      <Image
        source={{ uri: mediasUrls[currentMainMediaIndex] }}
        style={styles.mainMedia}
        width={mainMediaSize}
        height={height / 3}
      />
      <View style={styles.secondaryMediasContainer}>
        {secondaryMedias.map((uri) => (
          <TouchableOpacity
            key={uri}
            onPress={() => setCurrentMainMediaIndex(mediasUrls.indexOf(uri))}
          >
            <Image
              key={uri}
              source={{ uri }}
              style={styles.secondaryMedia}
              width={secondaryMediaSize}
              height={100}
            />
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    gap: 10,
  },
  mainMedia: {
    borderRadius: 10,
    marginBottom: 10,
  },
  secondaryMedia: {
    borderRadius: 10,
    marginBottom: 10,
  },
  secondaryMediasContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
});
