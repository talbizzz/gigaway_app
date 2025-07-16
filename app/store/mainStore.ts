import AsyncStorage from "@react-native-async-storage/async-storage";
import { isEqual } from "lodash";
import {
  createJSONStorage,
  devtools,
  persist,
  subscribeWithSelector,
} from "zustand/middleware";
import { immer } from "zustand/middleware/immer";
import { createWithEqualityFn } from "zustand/traditional";

export type State = {};

export const useMainStore = createWithEqualityFn<State>()(
  subscribeWithSelector(
    immer(
      devtools(
        persist((...a) => ({}), {
          name: "store",
          storage: createJSONStorage(() => AsyncStorage),
        })
      )
    )
  ),
  isEqual
);

export const resetStore = (state: State) => {};
