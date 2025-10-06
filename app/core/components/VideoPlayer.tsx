import { useVideoPlayer, VideoView } from "expo-video";
import { useEffect, useState } from "react";
import { StyleSheet, View } from "react-native";
import { CircleSnail } from "react-native-progress";
import { useStyles } from "../../styles/theme";
import { hexWithOpacity } from "../utils/helpers";
import { IconButton } from "./buttons/IconButton";

type VideoPlayerProps = {
  videoSource: string;
  width: number;
  height: number;
  loop?: boolean;
  autoplay?: boolean;
  hideNativeControls?: boolean;
};

export const VideoPlayer = (props: VideoPlayerProps) => {
  const theme = useStyles();
  const { videoSource, width, height, loop, autoplay } = props;
  const [muted, setMuted] = useState(true);
  const [videoLoaded, setVideoLoaded] = useState(false);

  const player = useVideoPlayer(videoSource, (player) => {
    player.loop = loop || false;
    if (autoplay) {
      player.play();
    }
    player.muted = muted;
  });
  const handleMuteToggle = () => {
    if (player) {
      player.muted = !muted;
    }
    setMuted(!muted);
  };

  useEffect(() => {
    const subscription = player.addListener("statusChange", (status) => {
      if (status.status === "readyToPlay") {
        setVideoLoaded(true);
      }
      if (status.status === "error") {
        console.error("Video Player Error: ", status.error);
      }
      if (status.status === "idle") {
        console.log("Video Player is idle");
      }
    });

    return () => {
      subscription?.remove();
    };
  }, [player]);

  return (
    <View style={[styles.contentContainer, { width, height }]}>
      {!videoLoaded && (
        <View
          style={[
            styles.loadingContainer,
            {
              width,
              height,
            },
          ]}
        >
          <CircleSnail
            size={width / 5}
            color={hexWithOpacity(theme.colors.dark, 0.3)}
            thickness={4}
          />
        </View>
      )}

      <IconButton
        icon={muted ? "Mute" : "Unmute"}
        size={24}
        onPress={handleMuteToggle}
        containerStyle={{
          ...styles.videoMuteButton,
        }}
        primaryColor={theme.colors.white}
        backgroundView={{
          backgroundColor: hexWithOpacity(theme.colors.black, 0.5),
          borderRadius: 10,
        }}
      />
      <VideoView
        style={[
          {
            width,
            height,
            backgroundColor: theme.colors.background,
          },
        ]}
        player={player}
        allowsPictureInPicture={false}
        nativeControls={!props.hideNativeControls}
        contentFit="contain"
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
  videoMuteButton: {
    position: "absolute",
    top: 5,
    left: 5,
    zIndex: 1,
    borderRadius: 10,
  },
  loadingContainer: {
    alignItems: "center",
    justifyContent: "center",
    position: "absolute",
    top: 0,
    left: 0,
    zIndex: 1,
  },
});
