import { StyleSheet, View } from "react-native";
import { BarredIconComponent } from "../../../core/components/BarredIconComponent";
import { SVGName } from "../../../core/components/ThemeSVG";
import { useStyles } from "../../../styles/theme";
import { Activity } from "../../../types/ActivityType";
import { SingleActivityPreview } from "./SingleActivityPreview";

type Props = {
  activities?: Activity[];
  iconName: SVGName;
  title: string;
};

export const ActivitiesFeed = (props: Props) => {
  const { activities } = props;
  const theme = useStyles();
  return (
    <View style={styles.container}>
      {activities?.map((activity) => (
        <SingleActivityPreview key={activity.id} activity={activity} />
      ))}
      {activities?.length === 0 && (
        <BarredIconComponent iconName={props.iconName} title={props.title} />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    display: "flex",
    flexDirection: "column-reverse",
    justifyContent: "flex-start",
    alignItems: "stretch",
    width: "100%",
    paddingTop: 10,
  },
  barred: {
    position: "absolute",
    height: 5,
    width: Math.sqrt(100 ** 2 + 100 ** 2),
    transform: [{ rotate: "-45deg" }],
    top: "80%",
    left: -20,
    right: -20,
  },
  emptyIconContainer: {
    margin: "auto",
    padding: 20,
    borderRadius: 100,
    borderWidth: 4,
    overflow: "hidden",
  },
  emptyContainer: {
    justifyContent: "center",
    alignItems: "center",
    gap: 20,
    padding: 20,
  },
});
