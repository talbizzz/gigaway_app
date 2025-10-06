import { useStyles } from "../../styles/theme";
import { Media } from "../../types/MediaType";
import { ImageComponent } from "./ImageComponent";
import { VideoPlayer } from "./VideoPlayer";

type Props = {
  media: Media;
  mediaWidth: number;
  aspectRatio?: number;
};

export const SingleMediaDisplay = ({
  media,
  mediaWidth,
  aspectRatio,
}: Props) => {
  const mediaHeight = mediaWidth / (aspectRatio || 1);
  const theme = useStyles();
  if (media.type === "video") {
    return (
      <VideoPlayer
        key={media.id}
        videoSource={media.uri}
        width={mediaWidth}
        height={mediaHeight}
        autoplay
        loop
        hideNativeControls
      />
    );
  }

  return (
    <ImageComponent
      key={media.id}
      uri={media.uri}
      width={mediaWidth}
      height={mediaHeight}
      backgroundColor={theme.colors.background}
    />
  );
};
