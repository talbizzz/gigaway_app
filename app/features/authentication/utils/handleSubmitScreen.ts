import { NavigationProp } from "@react-navigation/native";
import { AuthenticationStackParams } from "../../../navigation/AuthenticationStack";

export enum ScreenNames {
  name = "RegistrationNameScreen",
  familyName = "RegistrationFamilyNameScreen",
  birthday = "RegistrationBirthdayScreen",
  phoneNumber = "RegistrationPhoneNumberScreen",
  email = "RegistrationEmailScreen",
  registrationMethodScreen = "RegistrationMethodScreen",
}

export const handleSubmitScreen = (
  screenName: ScreenNames,
  navigation: NavigationProp<AuthenticationStackParams>
) => {
  switch (screenName) {
    case ScreenNames.name:
      navigation.navigate(ScreenNames.familyName);
      break;
    case ScreenNames.familyName:
      navigation.navigate(ScreenNames.birthday);
      break;
    case ScreenNames.birthday:
      navigation.navigate(ScreenNames.phoneNumber);
      break;
    case ScreenNames.phoneNumber:
      navigation.navigate(ScreenNames.email);
      break;
    default:
      break;
  }
};
