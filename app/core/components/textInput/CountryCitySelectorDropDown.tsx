import { City, Country } from "country-state-city";
import { useState } from "react";
import { sharedStyles } from "../../../styles/sharedStyles";
import { DropdownInput } from "./DropdownInput";

type Props = {
  onSelectionChange?: (
    option: { label: string; value: string } | undefined
  ) => void;
  selectedValue?: string;
};

export const allCountries = Country.getAllCountries().map((c) => ({
  label: c.name,
  value: c.isoCode,
}));

export const CountryCitySelectorDropDown = (props: Props) => {
  const [country, setCountry] = useState<string | undefined>(undefined);
  const [city, setCity] = useState<string | undefined>(undefined);

  const allCities = country
    ? City.getCitiesOfCountry(country)?.map((c) => ({
        label: c.name,
        value: c.name,
      }))
    : [];
  return (
    <>
      <DropdownInput
        label={"Country"}
        placeholder={"Select a country"}
        optionsList={allCountries.map((country) => ({
          label: country.label,
          value: country.value,
        }))}
        selectedValue={country}
        onSelectionChange={(option) => {
          setCountry(option?.value);
          setCity(undefined); // Reset city when country changes
          console.log("Selected country:", option);
          props.onSelectionChange?.(option);
        }}
        style={sharedStyles.flex1}
      />
      <DropdownInput
        label={"City"}
        placeholder={"Select a city"}
        optionsList={allCities}
        onSelectionChange={(option) => {
          setCity(option?.value);
          props.onSelectionChange?.(option);
        }}
        selectedValue={city}
        style={sharedStyles.flex1}
        disabled={!country} // Disable city dropdown if no country is selected
      />
    </>
  );
};
