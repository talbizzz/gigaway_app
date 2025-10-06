import { editUser } from "../../../connect/editUser";
import { InfoKey } from "../components/EditUserInformation";

export const editUserInfo = async (
  userId?: string,
  key?: InfoKey,
  value?: string | undefined
) => {
  if (!userId || !key || value === undefined) {
    throw new Error("Invalid parameters");
  }

  const location = {
    city: value.split(", ")[0],
    country: value.split(", ")[1],
  };

  const changeObject =
    key === "username"
      ? { [key]: value }
      : [
          "name",
          "email",
          "profession",
          "phoneNumber",
          "birthday",
          "location",
        ].includes(key)
      ? { [`personalInfo.${key}`]: key === "location" ? location : value }
      : {
          [`profileDetails.${
            key === "website"
              ? "websiteUrl"
              : key === "links"
              ? "socialLinks"
              : key
          }`]: value,
        };

  console.log("Editing user with:", { changeObject, userId });
  await editUser(changeObject, userId);
  console.log("User info edited successfully");
};
