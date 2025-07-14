import React from "react";
import { SvgProps } from "react-native-svg";

// Import all SVG icons
import * as SVGIcons from "../assets/svgs";

export type IconName = keyof typeof SVGIcons;

export interface IconMapItem {
  name: IconName;
  component: React.FC<SvgProps>;
  displayName: string;
  category?: string;
}

// Create a map of all available icons
export const iconMap: Record<IconName, IconMapItem> = {
  StarIcon: {
    name: "StarIcon",
    component: SVGIcons.StarIcon,
    displayName: "Star",
    category: "general",
  },
  HeartIcon: {
    name: "HeartIcon",
    component: SVGIcons.HeartIcon,
    displayName: "Heart",
    category: "general",
  },
  MenuIcon: {
    name: "MenuIcon",
    component: SVGIcons.MenuIcon,
    displayName: "Menu",
    category: "navigation",
  },
};

export const getIconComponent = (iconName: IconName): React.FC<SvgProps> => {
  const iconData = iconMap[iconName];
  if (!iconData) {
    throw new Error(`Icon "${iconName}" not found`);
  }
  return iconData.component;
};

export const getAllIcons = (): IconMapItem[] => {
  return Object.values(iconMap);
};

export const getIconsByCategory = (category: string): IconMapItem[] => {
  return Object.values(iconMap).filter((icon) => icon.category === category);
};

export const getAvailableCategories = (): string[] => {
  const categories = Object.values(iconMap)
    .map((icon) => icon.category)
    .filter(
      (category, index, array) => category && array.indexOf(category) === index
    );
  return categories as string[];
};
