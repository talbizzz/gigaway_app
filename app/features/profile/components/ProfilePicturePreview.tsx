import { StyleSheet, View, ViewStyle } from "react-native";
import { ImageComponent } from "../../../core/components/ImageComponent";
import { ThemeSVG } from "../../../core/components/ThemeSVG";
import { sharedStyles } from "../../../styles/sharedStyles";
import { useStyles } from "../../../styles/theme";

type Props = {
  profilePictureUrl?: string;
  width?: number;
  height?: number;
  style?: ViewStyle | ViewStyle[];
};

export const ProfilePicturePreview = (props: Props) => {
  const profilePictureUrl = props.profilePictureUrl;
  const theme = useStyles();

  return (
    <View
      style={[
        styles.profilePictureContainer,
        {
          width: props.width ? props.width : 80,
          height: props.height ? props.height : 80,
        },
        sharedStyles.shadow,
        props.style,
      ]}
    >
      {profilePictureUrl ? (
        <ImageComponent
          uri={profilePictureUrl}
          width={props.width || 80}
          height={props.height || 80}
          backgroundColor={theme.colors.background}
        />
      ) : (
        <ThemeSVG
          name="Profile"
          width={props.width || 60}
          height={props.height || 60}
          primaryColor={theme.colors.medium}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  profilePictureContainer: {
    width: 80,
    height: 80,
    borderRadius: 100,
    overflow: "hidden",
    justifyContent: "center",
    alignItems: "center",
  },
});
