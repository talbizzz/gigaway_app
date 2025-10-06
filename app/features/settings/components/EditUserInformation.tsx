import { StyleSheet, Text, View } from "react-native";
import { CustomButton } from "../../../core/components/buttons/CustomButton";
import { hexWithOpacity } from "../../../core/utils/helpers";
import { useStyles } from "../../../styles/theme";
import { User } from "../../../types/UserType";
import { useHandleEditUserInformation } from "../utils/useHandleEditUserInformation";

type Props = {
  user?: User;
};

export type InfoKey =
  | "username"
  | "name"
  | "email"
  | "profession"
  | "phoneNumber"
  | "birthday"
  | "location"
  | "website"
  | "bio";

export const EditUserInformation = (props: Props) => {
  const { user } = props;
  const theme = useStyles();

  if (!user) {
    return null;
  }

  const { infos, handleEditInfo } = useHandleEditUserInformation(user);

  const infosArray = Object.entries(infos);

  return (
    <View style={styles.container}>
      {infosArray.map(([key, value]) => (
        <CustomButton
          key={key}
          style={[
            styles.singleInfoContainer,
            {
              borderColor: theme.colors.light,
            },
          ]}
          onPress={() => handleEditInfo(key as InfoKey, value)}
        >
          <Text style={[theme.fontStyles.body, { color: theme.colors.dark }]}>
            {key.charAt(0).toUpperCase() + key.slice(1)}
          </Text>
          <Text
            style={[
              theme.fontStyles.body,
              {
                color: value
                  ? theme.colors.primary
                  : hexWithOpacity(theme.colors.medium, 0.3),
              },
              styles.valueText,
            ]}
            ellipsizeMode="tail"
          >
            {value || key}
          </Text>
        </CustomButton>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
    paddingHorizontal: 20,
    flexDirection: "column",
    alignItems: "flex-start",
    justifyContent: "flex-start",
  },
  singleInfoContainer: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderTopWidth: 0,
    gap: 20,
  },
  valueText: {
    maxWidth: "80%",
    textAlign: "right",
  },
});
