import { StyleSheet, Text, View } from "react-native";
import { CustomButton } from "../../../core/components/buttons/CustomButton";
import { hexWithOpacity } from "../../../core/utils/helpers";
import { useStyles } from "../../../styles/theme";
import { ProfilePicturePreview } from "../../profile/components/ProfilePicturePreview";

type Props = {
  searchResults: {
    type: "user";
    id: string;
    title: string;
    subtitle: string;
    avatarUrl?: string;
  }[];
  onResultPress: (id: string) => void;
};

export const SearchResults = (props: Props) => {
  const theme = useStyles();

  const handleClick = (id: string) => {
    props.onResultPress(id);
  };
  return (
    <View style={styles.container}>
      {props.searchResults.map((result) => (
        <CustomButton
          key={result.id}
          style={styles.singleResultContainer}
          onTouchEnd={() => props.onResultPress(result.id)}
        >
          <ProfilePicturePreview
            profilePictureUrl={result.avatarUrl}
            width={40}
            height={40}
          />
          <View>
            <Text style={[theme.fontStyles.h4]}>{result.title}</Text>
            <Text
              style={[
                theme.fontStyles.mini,
                { color: hexWithOpacity(theme.colors.medium, 0.7) },
              ]}
            >
              {result.subtitle}
            </Text>
          </View>
        </CustomButton>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
  },
  singleResultContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    paddingHorizontal: 20,
    gap: 10,
  },
});
