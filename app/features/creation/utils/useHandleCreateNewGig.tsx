import { useState } from "react";
import { Media } from "../../../types/MediaType";

export const useHandleCreateNewGig = () => {
  const [gigTitle, setGigTitle] = useState("");
  const [gigDescription, setGigDescription] = useState("");
  const [userRole, setUserRole] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [city, setCity] = useState("");
  const [links, setLinks] = useState<{ label: string; url: string }[]>([]);
  const [medias, setMedias] = useState<Media[]>([]);

  const handleFieldChange = (
    field: "title" | "description" | "role" | "startDate" | "endDate" | "city",
    value: string
  ) => {
    switch (field) {
      case "title":
        setGigTitle(value);
        break;
      case "description":
        setGigDescription(value);
        break;
      case "role":
        setUserRole(value);
        break;
      case "startDate":
        setStartDate(value);
        break;
      case "endDate":
        setEndDate(value);
        break;
      case "city":
        setCity(value);
        break;
      default:
        break;
    }
  };

  const handleAddLink = (link: { label: string; url: string }) => {
    setLinks((prevLinks) => [...prevLinks, link]);
  };

  const handleRemoveLink = (index: number) => {
    setLinks((prevLinks) => prevLinks.filter((_, i) => i !== index));
  };

  return {
    gigTitle,
    gigDescription,
    userRole,
    startDate,
    endDate,
    city,
    links,
    medias,
    handleFieldChange,
    handleAddLink,
    handleRemoveLink,
    setMedias,
  };
};
