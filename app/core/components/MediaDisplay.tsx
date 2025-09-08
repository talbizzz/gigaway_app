import React, { useRef, useState } from "react";
import {
  Dimensions,
  Image,
  NativeScrollEvent,
  NativeSyntheticEvent,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useStyles } from "../../styles/theme";
import { Media } from "../../types/MediaType";
import { hexWithOpacity } from "../utils/helpers";
import { VideoPlayer } from "./VideoPlayer";

type Props = {
  medias: Media[];
  aspectRatio?: number;
  showCounter?: boolean;
};

export const MediaDisplay = (props: Props) => {
  const { medias, aspectRatio = 1, showCounter = true } = props;
  const theme = useStyles();
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollViewRef = useRef<ScrollView>(null);

  const { width: screenWidth } = Dimensions.get("window");
  const mediaWidth = screenWidth;
  const mediaHeight = mediaWidth / aspectRatio;

  if (!medias || medias.length === 0) {
    return null;
  }

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const contentOffsetX = event.nativeEvent.contentOffset.x;
    const index = Math.round(contentOffsetX / mediaWidth);
    setCurrentIndex(index);
  };

  const renderMedia = (media: Media) => {
    if (media.type === "video") {
      return (
        <VideoPlayer
          videoSource={media.uri}
          width={mediaWidth}
          height={mediaHeight}
          autoplay={false}
          muted={true}
          loop={true}
          hideNativeControls={false}
        />
      );
    }

    return (
      <Image
        source={{ uri: media.uri }}
        style={[
          styles.media,
          {
            width: mediaWidth,
            height: mediaHeight,
          },
        ]}
        resizeMode="cover"
      />
    );
  };

  return (
    <View style={styles.container}>
      <ScrollView
        ref={scrollViewRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        style={styles.scrollView}
      >
        {medias.map((media) => (
          <View key={media.id} style={styles.mediaContainer}>
            {renderMedia(media)}
          </View>
        ))}
      </ScrollView>

      {/* Pagination Dots */}
      {medias.length > 1 && (
        <View style={styles.paginationContainer}>
          {medias.map((_, index) => (
            <View
              key={index}
              style={[
                styles.dot,
                {
                  backgroundColor:
                    index === currentIndex
                      ? theme.colors.white
                      : hexWithOpacity(theme.colors.white, 0.5),
                },
              ]}
            />
          ))}
        </View>
      )}

      {/* Counter */}
      {showCounter && medias.length > 1 && (
        <View style={styles.counterContainer}>
          <Text style={[theme.fontStyles.small, { color: theme.colors.white }]}>
            {currentIndex + 1}/{medias.length}
          </Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: "relative",
  },
  scrollView: {
    flex: 1,
  },
  mediaContainer: {
    justifyContent: "center",
    alignItems: "center",
  },
  media: {
    backgroundColor: "#f0f0f0",
  },
  paginationContainer: {
    position: "absolute",
    bottom: 15,
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 6,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  counterContainer: {
    position: "absolute",
    top: 15,
    right: 15,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
});
