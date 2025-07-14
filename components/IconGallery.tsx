import React, { useState } from "react";
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useTheme } from "../hooks/useTheme";
import {
  getAllIcons,
  getAvailableCategories,
  getIconsByCategory,
} from "../utils/iconUtils";
import { Icon } from "./Icon";

export interface IconGalleryProps {
  isDarkMode?: boolean;
  onIconSelect?: (iconName: string) => void;
  showCategories?: boolean;
}

export const IconGallery: React.FC<IconGalleryProps> = ({
  isDarkMode = false,
  onIconSelect,
  showCategories = true,
}) => {
  const theme = useTheme(isDarkMode);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const categories = getAvailableCategories();
  const icons = selectedCategory
    ? getIconsByCategory(selectedCategory)
    : getAllIcons();

  const handleIconPress = (iconName: string) => {
    if (onIconSelect) {
      onIconSelect(iconName);
    } else {
      Alert.alert("Icon Selected", `Selected: ${iconName}`);
    }
  };

  const renderCategoryFilter = () => {
    if (!showCategories) return null;

    return (
      <View style={styles.categoryContainer}>
        <TouchableOpacity
          style={[
            styles.categoryButton,
            {
              backgroundColor:
                selectedCategory === null ? theme.primary : theme.background,
            },
          ]}
          onPress={() => setSelectedCategory(null)}
        >
          <Text
            style={[
              styles.categoryText,
              {
                color:
                  selectedCategory === null ? theme.background : theme.text,
              },
            ]}
          >
            All
          </Text>
        </TouchableOpacity>

        {categories.map((category) => (
          <TouchableOpacity
            key={category}
            style={[
              styles.categoryButton,
              {
                backgroundColor:
                  selectedCategory === category
                    ? theme.primary
                    : theme.background,
              },
            ]}
            onPress={() => setSelectedCategory(category)}
          >
            <Text
              style={[
                styles.categoryText,
                {
                  color:
                    selectedCategory === category
                      ? theme.background
                      : theme.text,
                },
              ]}
            >
              {category}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    );
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.background }]}
    >
      <Text style={[styles.title, { color: theme.text }]}>Icon Gallery</Text>

      {renderCategoryFilter()}

      <View style={styles.grid}>
        {icons.map((icon) => (
          <TouchableOpacity
            key={icon.name}
            style={[styles.iconItem, { borderColor: theme.secondary }]}
            onPress={() => handleIconPress(icon.name)}
          >
            <Icon
              name={icon.name}
              size={32}
              primaryColor={theme.primary}
              secondaryColor={theme.secondary}
            />
            <Text style={[styles.iconName, { color: theme.text }]}>
              {icon.displayName}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 16,
    textAlign: "center",
  },
  categoryContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: 16,
    gap: 8,
  },
  categoryButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  categoryText: {
    fontSize: 12,
    fontWeight: "500",
    textTransform: "capitalize",
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-around",
  },
  iconItem: {
    alignItems: "center",
    padding: 16,
    margin: 8,
    borderRadius: 8,
    borderWidth: 1,
    minWidth: 80,
  },
  iconName: {
    fontSize: 10,
    marginTop: 8,
    textAlign: "center",
  },
});

export default IconGallery;
