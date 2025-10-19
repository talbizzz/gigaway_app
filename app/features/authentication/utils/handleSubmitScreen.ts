import { NavigationProp } from "@react-navigation/native";
import { AuthenticationStackParams } from "../../../navigation/AuthenticationStack";

export enum ScreenNames {
  name = "RegistrationNameScreen",
  profession = "RegistrationProfessionScreen",
  birthday = "RegistrationBirthdayScreen",
  phoneNumber = "RegistrationPhoneNumberScreen",
  location = "RegistrationLocationScreen",
  email = "RegistrationEmailScreen",
  registrationMethodScreen = "RegistrationMethodScreen",
}

export const handleSubmitScreen = (
  screenName: ScreenNames,
  navigation: NavigationProp<AuthenticationStackParams>
) => {
  switch (screenName) {
    case ScreenNames.name:
      navigation.navigate(ScreenNames.profession);
      break;
    case ScreenNames.profession:
      navigation.navigate(ScreenNames.birthday);
      break;
    case ScreenNames.birthday:
      navigation.navigate(ScreenNames.phoneNumber);
      break;
    case ScreenNames.phoneNumber:
      console.log("navigating to location");
      navigation.navigate(ScreenNames.location);
      break;
    case ScreenNames.location:
      console.log("navigating to email");
      navigation.navigate(ScreenNames.email);
      break;
    default:
      break;
  }
};
