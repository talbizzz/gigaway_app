import { getAllPossibleSubstrings } from "./getAllPossibleSubstrings";

export const convertValuesToSearchParamsArray = (values: string[]) => {
  return values.flatMap((v) => getAllPossibleSubstrings(v));
};
