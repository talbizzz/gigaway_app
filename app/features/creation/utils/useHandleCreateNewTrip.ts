import { useEffect, useState } from "react";
import { Media } from "../../../types/MediaType";
import { Location } from "../../../types/UserType";

export const useHandleCreateNewTrip = () => {
  const [tripTitle, setTripTitle] = useState("");
  const [tripDescription, setTripDescription] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [city, setCity] = useState("");
  const [country, setCountry] = useState("");
  const [purpose, setPurpose] = useState<"professional" | "personal">();
  const [medias, setMedias] = useState<Media[]>([]);

  const handleFieldChange = (
    field:
      | "title"
      | "description"
      | "startDate"
      | "endDate"
      | "location"
      | "purpose",
    value: string | Location
  ) => {
    switch (field) {
      case "title":
        setTripTitle(value as string);
        break;
      case "description":
        setTripDescription(value as string);
        break;
      case "startDate":
        setStartDate(value as string);
        break;
      case "endDate":
        setEndDate(value as string);
        break;
      case "location":
        setCity((value as Location).city || "");
        setCountry((value as Location).country || "");
        break;
      case "purpose":
        setPurpose(
          purpose === value ? undefined : (value as "professional" | "personal")
        );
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
    country,
    purpose,
    medias,
    setMedias,
    handleFieldChange,
  };
};
