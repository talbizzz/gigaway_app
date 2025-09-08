import BottomSheet, { BottomSheetScrollView } from "@gorhom/bottom-sheet";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useCallback } from "react";
import { MainStackParams } from "../../navigation/MainStack";
import { sharedStyles } from "../../styles/sharedStyles";
import { useStyles } from "../../styles/theme";
import { hexWithOpacity } from "../utils/helpers";

type Props = {
  children: React.ReactNode;
};

export const BottomSheetScreenWrapper = ({ children }: Props) => {
  const navigation =
    useNavigation<NativeStackNavigationProp<MainStackParams>>();

  const close = () => navigation.goBack();

  const handleSheetChanges = useCallback(
    (index: number) => {
      if (index === -1) {
        close();
      }
    },
    [close]
  );

  const theme = useStyles();

  return (
    <BottomSheet
      index={0}
      snapPoints={["85%"]}
      style={[
        sharedStyles.radiusTop20,
        { backgroundColor: theme.colors.background },
      ]}
      containerStyle={[
        { backgroundColor: hexWithOpacity(theme.colors.black, 0.5) },
      ]}
      enablePanDownToClose
      handleComponent={null}
      onChange={handleSheetChanges}
      enableDynamicSizing={false}
    >
      <BottomSheetScrollView>{children}</BottomSheetScrollView>
    </BottomSheet>
  );
};
