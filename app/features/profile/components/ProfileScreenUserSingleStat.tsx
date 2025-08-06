import { StyleSheet, Text, View } from "react-native";
import { hexWithOpacity } from "../../../core/utils/helpers";
import { useStyles } from "../../../styles/theme";

type Props = {
  title: string;
  value: number;
};

export const ProfileScreenUserSingleStat = ({ title, value }: Props) => {
  const theme = useStyles();
  return (
    <View style={styles.statContainer}>
      <Text style={theme.fontStyles.h3}>{value}</Text>
      <Text
        style={[
          theme.fontStyles.small,
          { color: hexWithOpacity(theme.colors.medium, 0.7) },
        ]}
      >
        {title}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  statContainer: {
    flex: 1,
    alignItems: "center",
  },
});
