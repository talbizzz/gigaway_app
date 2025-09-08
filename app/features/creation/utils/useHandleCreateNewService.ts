import { useState } from "react";
import { Media } from "../../../types/MediaType";

export const useHandleCreateNewService = () => {
  const [serviceTitle, setServiceTitle] = useState("");
  const [serviceDescription, setServiceDescription] = useState("");
  const [category, setCategory] = useState("");
  const [location, setLocation] = useState("");
  const [isRemote, setIsRemote] = useState(false);
  const [price, setPrice] = useState("");
  const [currency, setCurrency] = useState("EUR");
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
    value: string | boolean
  ) => {
    switch (field) {
      case "title":
        setServiceTitle(value as string);
        break;
      case "description":
        setServiceDescription(value as string);
        break;
      case "category":
        setCategory(value as string);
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
    serviceTitle,
    serviceDescription,
    category,
    location,
    isRemote,
    price,
    currency,
    medias,
    setMedias,
    handleFieldChange,
  };
};
