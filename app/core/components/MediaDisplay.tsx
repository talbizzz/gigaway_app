import React, { useRef, useState } from "react";
import {
  Dimensions,
  NativeScrollEvent,
  NativeSyntheticEvent,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";
import { useStyles } from "../../styles/theme";
import { Media } from "../../types/MediaType";
import { hexWithOpacity } from "../utils/helpers";
import { SingleMediaDisplay } from "./SingleMediaDisplay";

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

  if (!medias || medias.length === 0) {
    return null;
  }

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const contentOffsetX = event.nativeEvent.contentOffset.x;
    const index = Math.round(contentOffsetX / mediaWidth);
    setCurrentIndex(index);
  };

  return (
    <View
      style={[styles.container, { backgroundColor: theme.colors.background }]}
    >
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
            <SingleMediaDisplay
              media={media}
              mediaWidth={mediaWidth}
              aspectRatio={aspectRatio}
            />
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
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: "relative",
  },
  scrollView: {},
  mediaContainer: {
    justifyContent: "center",
    alignItems: "center",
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
