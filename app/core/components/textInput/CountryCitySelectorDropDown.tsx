import { City, Country } from "country-state-city";
import { useState } from "react";
import { Location } from "../../../types/UserType";
import { DropdownInput } from "./DropdownInput";

type Props = {
  onSelectionChange?: (option: Location | undefined) => void;
  selectedValue?: Location;
  fieldRequired?: boolean;
};

export const allCountries = Country.getAllCountries().map((c) => ({
  label: c.name,
  value: c.isoCode,
}));

export const CountryCitySelectorDropDown = (props: Props) => {
  const [country, setCountry] = useState<string | undefined>(
    props.selectedValue?.country
  );
  const [city, setCity] = useState<string | undefined>(
    props.selectedValue?.city
  );

  const allCities = country
    ? City.getCitiesOfCountry(country)?.map((c) => ({
        label: c.name,
        value: c.name,
      }))
    : [];
  return (
    <>
      <DropdownInput
        label={"Country" + (props.fieldRequired ? "*" : "")}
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
        }}
      />
      <DropdownInput
        label={"City" + (props.fieldRequired ? "*" : "")}
        placeholder={"Select a city"}
        optionsList={allCities}
        onSelectionChange={(option) => {
          setCity(option?.value);
          if (option?.value && country) {
            props.onSelectionChange?.({
              country: country || "",
              city: option?.value || "",
            });
          }
        }}
        selectedValue={city}
        disabled={!country} // Disable city dropdown if no country is selected
      />
    </>
  );
};
