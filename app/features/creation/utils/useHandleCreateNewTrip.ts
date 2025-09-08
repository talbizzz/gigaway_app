import { useEffect, useState } from "react";
import { Media } from "../../../types/MediaType";

export const useHandleCreateNewTrip = () => {
  const [tripTitle, setTripTitle] = useState("");
  const [tripDescription, setTripDescription] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [city, setCity] = useState("");
  const [purpose, setPurpose] = useState<"professional" | "personal">(
    "personal"
  );
  const [medias, setMedias] = useState<Media[]>([]);

  const handleFieldChange = (
    field:
      | "title"
      | "description"
      | "startDate"
      | "endDate"
      | "city"
      | "purpose",
    value: string
  ) => {
    switch (field) {
      case "title":
        setTripTitle(value);
        break;
      case "description":
        setTripDescription(value);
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
      case "purpose":
        setPurpose(value as "professional" | "personal");
        break;
      default:
        break;
    }
  };

  useEffect(() => {
    if (
      startDate &&
      (new Date(startDate) > new Date(endDate) || endDate === "")
    ) {
      setEndDate(startDate);
    }
  }, [startDate]);

  return {
    tripTitle,
    tripDescription,
    startDate,
    endDate,
    city,
    purpose,
    medias,
    setMedias,
    handleFieldChange,
  };
};
