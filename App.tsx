import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { HeartIcon, MenuIcon, StarIcon } from "./assets/svgs";
import { Icon } from "./components/Icon";
import { IconGallery } from "./components/IconGallery";
import { ThemeSVG } from "./components/ThemeSVG";
import { useTheme, useThemedSVGProps } from "./hooks/useTheme";

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [showGallery, setShowGallery] = useState(false);
  const theme = useTheme(isDarkMode);
  const primarySVGProps = useThemedSVGProps(theme, "primary");
  const accentSVGProps = useThemedSVGProps(theme, "accent");

  if (showGallery) {
    return (
      <View style={[styles.container, { backgroundColor: theme.background }]}>
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => setShowGallery(false)}
          >
            <Text style={[styles.backButtonText, { color: theme.primary }]}>
              ← Back
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.themeButton}
            onPress={() => setIsDarkMode(!isDarkMode)}
          >
            <Text style={[styles.buttonText, { color: theme.primary }]}>
              {isDarkMode ? "☀️" : "🌙"}
            </Text>
          </TouchableOpacity>
        </View>
        <IconGallery
          isDarkMode={isDarkMode}
          onIconSelect={(iconName) => console.log("Selected:", iconName)}
        />
      </View>
    );
  }

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.background }]}
    >
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.text }]}>
          SVG Icon System
        </Text>
        <TouchableOpacity
          style={styles.themeButton}
          onPress={() => setIsDarkMode(!isDarkMode)}
        >
          <Text style={[styles.buttonText, { color: theme.primary }]}>
            {isDarkMode ? "☀️" : "🌙"}
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.text }]}>
          Basic ThemeSVG Usage
        </Text>
        <View style={styles.iconRow}>
          <View style={styles.iconExample}>
            <Text style={[styles.label, { color: theme.text }]}>Default</Text>
            <ThemeSVG SvgComponent={StarIcon} width={32} />
          </View>

          <View style={styles.iconExample}>
            <Text style={[styles.label, { color: theme.text }]}>Themed</Text>
            <ThemeSVG
              SvgComponent={HeartIcon}
              {...primarySVGProps}
              width={32}
            />
          </View>

          <View style={styles.iconExample}>
            <Text style={[styles.label, { color: theme.text }]}>Accent</Text>
            <ThemeSVG SvgComponent={MenuIcon} {...accentSVGProps} width={32} />
          </View>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.text }]}>
          Icon Component with Names
        </Text>
        <View style={styles.iconRow}>
          <View style={styles.iconExample}>
            <Text style={[styles.label, { color: theme.text }]}>Star</Text>
            <Icon name="StarIcon" size={32} primaryColor={theme.primary} />
          </View>

          <View style={styles.iconExample}>
            <Text style={[styles.label, { color: theme.text }]}>Heart</Text>
            <Icon name="HeartIcon" size={32} primaryColor={theme.accent} />
          </View>

          <View style={styles.iconExample}>
            <Text style={[styles.label, { color: theme.text }]}>Menu</Text>
            <Icon name="MenuIcon" size={32} primaryColor={theme.secondary} />
          </View>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.text }]}>
          Different Sizes
        </Text>
        <View style={styles.iconRow}>
          <View style={styles.iconExample}>
            <Text style={[styles.label, { color: theme.text }]}>
              Small (16px)
            </Text>
            <Icon name="StarIcon" size={16} primaryColor={theme.primary} />
          </View>

          <View style={styles.iconExample}>
            <Text style={[styles.label, { color: theme.text }]}>
              Medium (24px)
            </Text>
            <Icon name="StarIcon" size={24} primaryColor={theme.primary} />
          </View>

          <View style={styles.iconExample}>
            <Text style={[styles.label, { color: theme.text }]}>
              Large (48px)
            </Text>
            <Icon name="StarIcon" size={48} primaryColor={theme.primary} />
          </View>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.text }]}>
          Icons with Badges
        </Text>
        <View style={styles.iconRow}>
          <View style={styles.iconExample}>
            <Text style={[styles.label, { color: theme.text }]}>
              Notification
            </Text>
            <Icon
              name="HeartIcon"
              size={32}
              primaryColor={theme.primary}
              badge={true}
              badgeColor="#ff4444"
              badgePosition="top-right"
            />
          </View>

          <View style={styles.iconExample}>
            <Text style={[styles.label, { color: theme.text }]}>
              Menu Alert
            </Text>
            <Icon
              name="MenuIcon"
              size={32}
              primaryColor={theme.secondary}
              badge={true}
              badgeColor="#44ff44"
              badgePosition="top-left"
            />
          </View>
        </View>
      </View>

      <TouchableOpacity
        style={[styles.galleryButton, { backgroundColor: theme.primary }]}
        onPress={() => setShowGallery(true)}
      >
        <Text style={[styles.galleryButtonText, { color: theme.background }]}>
          View Icon Gallery
        </Text>
      </TouchableOpacity>

      <StatusBar style={isDarkMode ? "light" : "dark"} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 20,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
  },
  backButton: {
    padding: 10,
  },
  backButtonText: {
    fontSize: 16,
    fontWeight: "500",
  },
  themeButton: {
    padding: 10,
  },
  buttonText: {
    fontSize: 20,
  },
  section: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 15,
    color: "#333",
  },
  iconRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    width: "100%",
    marginBottom: 20,
  },
  iconExample: {
    alignItems: "center",
    padding: 10,
  },
  label: {
    fontSize: 12,
    color: "#666",
    marginBottom: 8,
    textAlign: "center",
  },
  galleryButton: {
    backgroundColor: "#007AFF",
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 20,
    marginBottom: 40,
  },
  galleryButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#fff",
  },
});
