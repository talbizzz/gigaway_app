import { StyleSheet, View } from "react-native";
import { editUser } from "../../../connect/editUser";
import { LabeledSwitchButton } from "../../../core/components/LabeledSwitchButton";
import { AvailabilityFlags } from "../../../types/UserType";

type Props = {
  userAvailabilityFlags?: AvailabilityFlags;
};

export const EditUserAvailability = (props: Props) => {
  const handleToggle = async (
    flag: keyof AvailabilityFlags,
    isChecked: boolean
  ) => {
    await editUser({ [`availabilityFlags.${flag}`]: isChecked });
  };

  return (
    <View style={styles.container}>
      <LabeledSwitchButton
        label="Available to grab a drink"
        isChecked={!!props.userAvailabilityFlags?.isAvailableForCoffee}
        setIsChecked={(isChecked) =>
          handleToggle("isAvailableForCoffee", isChecked)
        }
      />
      <LabeledSwitchButton
        label="Welcome to share accommodation"
        isChecked={
          !!props.userAvailabilityFlags?.isAvailableForAccomodationSharing
        }
        setIsChecked={(isChecked) =>
          handleToggle("isAvailableForAccomodationSharing", isChecked)
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    display: "flex",
    flexDirection: "column",
    width: "100%",
    paddingHorizontal: 20,
  },
});
