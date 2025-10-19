import { StyleSheet, View } from "react-native";
import { Tabs } from "../../core/components/Tabs";
import { SearchBar } from "../../core/components/textInput/SearchBar";
import { SVGName } from "../../core/components/ThemeSVG";
import { SearchResults } from "./components/SearchResults";
import { useHandleSearchUsers } from "./utils/useHandleSearchUsers";

const tabs: { name: string; iconName: SVGName }[] = [
  { name: "users", iconName: "Profile" },
  { name: "gigs", iconName: "Schedule" },
  { name: "services", iconName: "Service" },
  { name: "trips", iconName: "Trip" },
];

export const SearchScreen = () => {
  const { searchResults, searchText, setSearchText, handleResultPress } =
    useHandleSearchUsers();

  return (
    <View style={styles.container}>
      <SearchBar
        placeholder="Search activities, users, gigs..."
        value={searchText}
        onChangeText={setSearchText}
      />
      <Tabs tabs={tabs} />
      <SearchResults
        searchResults={searchResults}
        onResultPress={handleResultPress}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: "flex-start",
    alignItems: "center",
    height: "100%",
    width: "100%",
    gap: 20,
    paddingTop: 80,
    backgroundColor: "#fff",
  },
});
