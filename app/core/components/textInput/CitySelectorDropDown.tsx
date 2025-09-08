import { City } from "country-state-city";
import { sharedStyles } from "../../../styles/sharedStyles";
import { DropdownInput } from "./DropdownInput";

type Props = {
  optionsList?: { label: string; value: string }[];
  onSelectionChange?: (
    option: { label: string; value: string } | undefined
  ) => void;
  selectedValue?: string;
};

export const allGermanCities = City.getCitiesOfCountry("DE")?.map(
  (c) => c.name
);

export const CitySelectorDropDown = (props: Props) => {
  return (
    <DropdownInput
      label={"City"}
      placeholder={"Select a city"}
      optionsList={
        props.optionsList ||
        allGermanCities?.map((city) => ({
          label: city,
          value: city,
        }))
      }
      onSelectionChange={props.onSelectionChange}
      selectedValue={props.selectedValue}
      style={sharedStyles.flex1}
    />
  );
};
