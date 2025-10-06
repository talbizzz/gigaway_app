import { useState } from "react";
import { Media } from "../../../types/MediaType";

export const useHandleCreateNewService = () => {
  const [serviceTitle, setServiceTitle] = useState<string>();
  const [serviceDescription, setServiceDescription] = useState<string>();
  const [category, setCategory] = useState<string>();
  const [location, setLocation] = useState<string>();
  const [isRemote, setIsRemote] = useState<boolean>();
  const [price, setPrice] = useState<string>();
  const [currency, setCurrency] = useState<string>("EUR");
  const [medias, setMedias] = useState<Media[]>([]);

  const handleFieldChange = (
    field:
      | "title"
      | "description"
      | "category"
      | "location"
      | "price"
      | "currency"
      | "isRemote",
    value: string | boolean | undefined
  ) => {
    switch (field) {
      case "title":
        setServiceTitle(value as string);
        break;
      case "description":
        setServiceDescription(value as string);
        break;
      case "category":
        setCategory(category === value ? undefined : (value as string));
        break;
      case "location":
        setLocation(value as string);
        break;
      case "price":
        setPrice(value as string);
        break;
      case "currency":
        setCurrency(value as string);
        break;
      case "isRemote":
        setIsRemote(value as boolean);
        break;
      default:
        break;
    }
  };

  return {
    // fields
    serviceTitle,
    serviceDescription,
    category,
    location,
    isRemote,
    price,
    currency,
    medias,

    // setters
    setMedias,
    handleFieldChange,
  };
};
