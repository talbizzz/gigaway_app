import { ImageBackground, StyleSheet, Text, View } from "react-native";
import { MainButton } from "../../../core/components/buttons/MainButton";
import Header from "../../../core/components/Header";
import getAsset from "../../../core/utils/getAsset";
import { hexWithOpacity } from "../../../core/utils/helpers";
import { useAuthenticationNavigation } from "../../../navigation/utils/useHandleNavigation";
import { colors } from "../../../styles/colors";
import { textStyles } from "../../../styles/textStyles";
import { useStyles } from "../../../styles/theme";

export const LoginMethodScreen = () => {
  const navigation = useAuthenticationNavigation();
  const handleEmailLogin = () => {
    navigation.navigate("LoginEmailScreen");
  };
  const theme = useStyles();

  return (
    <>
      <Header
        headerTransparent
        firstButtonLeft={{
          iconName: "Back",
          primaryColor: colors.background,
          onClick: () => {
            navigation.goBack();
          },
        }}
        buttonBackgroundCircleInvisible={true}
      />
      <ImageBackground
        source={getAsset("authenticationBackground")}
        style={styles.image}
        resizeMode="cover"
      >
        <View style={styles.backgroundScreen} />
        <View style={styles.innerTopContainer}>
          <Text style={[textStyles.h1, styles.text]}>Gig away</Text>
          <Text style={[textStyles.h2, styles.text]}>
            Connect with artists from everywhere
          </Text>
        </View>
        <View style={styles.innerBottomContainer}>
          <View style={styles.buttonsContainer}>
            <MainButton
              title={"Continue with Google"}
              iconName={"GoogleLogo"}
              bordersRounded
            />
            <MainButton
              title={"Continue with Email"}
              iconName={"Mail"}
              iconPrimaryColor={theme.colors.white}
              onPress={handleEmailLogin}
              bordersRounded
            />
          </View>
        </View>
      </ImageBackground>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  backgroundScreen: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: "100%",
    height: "100%",
    backgroundColor: hexWithOpacity(colors.black, 0.3),
  },
  image: {
    width: "100%",
    height: "100%",
  },
  innerTopContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "flex-start",
    paddingTop: 70,
    gap: 20,
  },
  separatorContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: colors.white,
    marginTop: 5,
  },
  text: {
    color: colors.white,
    textAlign: "center",
  },
  innerBottomContainer: {
    flex: 1,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  buttonsContainer: {
    display: "flex",
    alignItems: "stretch",
    justifyContent: "center",
    gap: 10,
  },
});
