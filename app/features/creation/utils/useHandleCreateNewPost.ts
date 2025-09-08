import { useState } from "react";
import { Media } from "../../../types/MediaType";

export const useHandleCreateNewPost = () => {
  const [postTitle, setPostTitle] = useState("");
  const [postDescription, setPostDescription] = useState("");
  const [city, setCity] = useState("");
  const [medias, setMedias] = useState<Media[]>([]);

  const handleFieldChange = (
    field: "title" | "description" | "city",
    value: string
  ) => {
    switch (field) {
      case "title":
        setPostTitle(value);
        break;
      case "description":
        setPostDescription(value);
        break;
      case "city":
        setCity(value);
        break;
      default:
        break;
    }
  };

  return {
    postTitle,
    postDescription,
    city,
    medias,
    setMedias,
    handleFieldChange,
  };
};
