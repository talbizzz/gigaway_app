import { StateCreator } from "zustand";
import { User } from "../types/UserType";
import { State } from "./mainStore";

export type UserState = {
  userId?: string;
  user?: User;

  setUserId: (userId?: string) => void;
  setUser: (user?: User) => void;
  resetUserState: () => void;
};

const initialState = {
  userId: undefined,
  user: undefined,
};

export const createUserSlice: StateCreator<UserState> = (set) => ({
  ...initialState,
  setUserId: (userId?: string) => {
    set({ userId: userId });
  },
  setUser: (user?: User) => {
    set({ user: user });
  },
  resetUserState: () => {
    set(initialState);
  },
});

export const getUser = (state: State) => state.user;
export const getUserId = (state: State) => {
  return state.userId;
};
export const getUserFullName = (state: State) => {
  return `${state?.user?.personalInfo.name} ${state?.user?.personalInfo.familyName}`;
};
export const getUserProfession = (state: State) => {
  return state.user?.personalInfo.profession;
};
export const getUserName = (state: State) => {
  return state.user ? state.user.personalInfo.name : "";
};
export const getUserProfilePicture = (state: State) => {
  return state.user ? state.user.profileDetails?.profilePictureUrl : undefined;
};

export const getAmountPosts = (state: State) => {
  return state.user?.linkedIds?.postIds?.length ?? 0;
};

export const getAmountGigs = (state: State) => {
  return state.user?.linkedIds?.gigIds?.length ?? 0;
};

export const getAmountFollowers = (state: State) => {
  return state.user?.linkedIds?.followersIds?.length ?? 0;
};

export const getAmountFollowing = (state: State) => {
  return state.user?.linkedIds?.folowingIds?.length ?? 0;
};

export const getUserLocation = (state: State) => {
  return state.user?.personalInfo.location;
};

export const getUserBio = (state: State) => {
  return state.user?.profileDetails?.bio;
};

export const getUserAvailabilityFlags = (state: State) => {
  return state.user?.availabilityFlags;
};
