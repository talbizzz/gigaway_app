import { useState } from "react";
import {
  Image,
  StyleSheet,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from "react-native";
import { Media } from "../../types/MediaType";
import { VideoPlayer } from "./VideoPlayer";

type Props = {
  medias: Media[];
};

export const MediaPreview = (props: Props) => {
  const { medias } = props;

  const [currentMainMediaIndex, setCurrentMainMediaIndex] = useState(0);
  const secondaryMedias = medias.filter(
    (_, index) => index !== currentMainMediaIndex
  );
  const { width, height } = useWindowDimensions();
  const mainMediaSize = width - 80;
  // Calculate size for exactly 3 secondary medias with proper spacing
  // Account for 2 gaps between 3 items (10px each) = 20px total
  const secondaryMediaSize = (mainMediaSize - 30) / 3;
  const renderMedia = (media: Media, height: number, width: number) =>
    media.type === "video" ? (
      <VideoPlayer
        videoSource={media.uri}
        width={width}
        height={height}
        autoplay
        muted
        loop
        hideNativeControls
      />
    ) : (
      <Image
        source={{ uri: media.uri }}
        width={width}
        height={height}
        style={styles.mediaContainer}
      />
    );
  return (
    <View style={styles.container}>
      {renderMedia(medias[currentMainMediaIndex], height / 3, mainMediaSize)}
      <View style={styles.secondaryMediasContainer}>
        {secondaryMedias.map((media) => (
          <TouchableOpacity
            key={media.id}
            onPress={() => setCurrentMainMediaIndex(medias.indexOf(media))}
          >
            {renderMedia(media, secondaryMediaSize, secondaryMediaSize)}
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
  secondaryMediasContainer: {
    flexDirection: "row",
    justifyContent: "flex-start",
    flexWrap: "wrap",
    gap: 10,
  },
  mediaContainer: {
    borderRadius: 10,
    overflow: "hidden",
    backgroundColor: "aliceblue",
  },
});
