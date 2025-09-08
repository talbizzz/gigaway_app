import { useVideoPlayer, VideoView } from "expo-video";
import { StyleSheet, View } from "react-native";
import { useStyles } from "../../styles/theme";
import { hexWithOpacity } from "../utils/helpers";

type VideoPlayerProps = {
  videoSource: string;
  width: number;
  height: number;
  loop?: boolean;
  autoplay?: boolean;
  muted?: boolean;
  hideNativeControls?: boolean;
};

export const VideoPlayer = (props: VideoPlayerProps) => {
  const theme = useStyles();
  const { videoSource, width, height, loop, autoplay } = props;
  const player = useVideoPlayer(videoSource, (player) => {
    player.loop = loop || false;
    if (autoplay) {
      player.play();
    }
    player.muted = props.muted || false;
  });
  return (
    <View style={[styles.contentContainer, { width, height }]}>
      <VideoView
        style={[
          {
            width,
            height,
            backgroundColor: hexWithOpacity(theme.colors.medium, 1),
            borderRadius: 10,
            overflow: "hidden",
          },
        ]}
        player={player}
        allowsFullscreen={false}
        allowsPictureInPicture={false}
        nativeControls={!props.hideNativeControls}
        contentFit="cover"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  contentContainer: {
    flex: 1,
    padding: 10,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 50,
  },
  controlsContainer: {
    padding: 10,
  },
});
