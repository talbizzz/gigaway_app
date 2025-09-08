import React, { useEffect, useState } from "react";
import {
  FlatList,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { colors } from "../../../styles/colors";
import { textStyles } from "../../../styles/textStyles";
import { hexWithOpacity } from "../../utils/helpers";
import { ThemeSVG } from "../ThemeSVG";
import { SearchBar } from "./SearchBar";
import { TextField, TextFieldProps } from "./TextField";

type DropdownOption = {
  label: string;
  value: string;
};

type Props = Omit<
  TextFieldProps,
  "onChangeText" | "onClick" | "onSelectionChange"
> & {
  optionsList?: DropdownOption[];
  onSelectionChange?: (option: DropdownOption | undefined) => void;
  placeholder?: string;
  selectedValue?: string;
  disabled?: boolean;
};

export const DropdownInput = ({
  optionsList = [],
  onSelectionChange,
  placeholder = "Select an option",
  selectedValue,
  ...textFieldProps
}: Props) => {
  const [searchValue, setSearchValue] = useState("");
  const filteredOptions =
    searchValue === "" || searchValue === null || !searchValue
      ? optionsList.filter((option) => option.value !== selectedValue)
      : optionsList.filter(
          (option) =>
            option.value.toLowerCase().includes(searchValue.toLowerCase()) &&
            option.value !== selectedValue
        );

  const [isVisible, setIsVisible] = useState(false);
  const [selectedOption, setSelectedOption] = useState<DropdownOption | null>(
    selectedValue
      ? optionsList.find((option) => option.value === selectedValue) || null
      : null
  );

  const handleSelectOption = (option: DropdownOption) => {
    setSelectedOption(option);
    setIsVisible(false);
    onSelectionChange?.(option);
    setSearchValue("");
  };

  const handleClearSelection = () => {
    setSelectedOption(null);
    setIsVisible(false);
    onSelectionChange?.(undefined);
  };

  const renderOption = ({ item }: { item: DropdownOption }) => (
    <TouchableOpacity
      key={item.value}
      style={styles.optionItem}
      onPress={() => handleSelectOption(item)}
    >
      <Text style={styles.optionText}>{item.label}</Text>
    </TouchableOpacity>
  );

  const handleModalClose = () => {
    setIsVisible(false);
    setSearchValue("");
    setSelectedOption(null);
  };

  useEffect(() => {
    return () => {
      setSearchValue("");
      setSelectedOption(null);
    };
  }, []);

  return (
    <View>
      <TextField
        {...textFieldProps}
        value={selectedOption?.label || ""}
        placeholder={placeholder}
        editable={false}
        onClick={() => setIsVisible(true)}
        disabled={textFieldProps.disabled || false}
      />

      <Modal
        visible={isVisible}
        transparent
        animationType="fade"
        onRequestClose={handleModalClose}
      >
        <Pressable style={styles.modalOverlay} onPress={handleModalClose}>
          <View style={styles.modalContainer}>
            <View style={styles.dropdownHeader}>
              <Text style={styles.headerText}>Select an option</Text>
              <TouchableOpacity
                style={styles.closeButton}
                onPress={handleModalClose}
              >
                <Text style={styles.closeButtonText}>×</Text>
              </TouchableOpacity>
            </View>

            <SearchBar
              value={searchValue}
              placeholder="Search..."
              onChangeText={setSearchValue}
            />
            {selectedOption && (
              <TouchableOpacity
                key={selectedValue}
                style={[styles.optionItem, styles.selectedItem]}
                onPress={() => handleSelectOption(selectedOption)}
              >
                <Text style={styles.optionText}>{selectedOption.label}</Text>
                <ThemeSVG
                  name="Checkmark"
                  width={24}
                  height={24}
                  color={colors.primary}
                />
              </TouchableOpacity>
            )}
            <FlatList
              data={filteredOptions}
              renderItem={renderOption}
              keyExtractor={(item, index) => item.value + index.toString()}
              style={styles.optionsList}
              showsVerticalScrollIndicator={false}
              bounces={false}
            />
          </View>
        </Pressable>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: hexWithOpacity(colors.dark, 0.5),
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  modalContainer: {
    backgroundColor: colors.white,
    borderRadius: 12,
    maxHeight: "70%",
    width: "100%",
    maxWidth: 400,
    elevation: 5,
    shadowColor: colors.dark,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
  dropdownHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: hexWithOpacity(colors.medium, 0.2),
  },
  headerText: {
    ...textStyles.body,
    fontWeight: "600",
    color: colors.dark,
  },
  closeButton: {
    padding: 4,
  },
  closeButtonText: {
    fontSize: 24,
    color: colors.medium,
    fontWeight: "bold",
  },
  optionsList: {
    maxHeight: 300,
  },
  optionItem: {
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: hexWithOpacity(colors.light, 0.5),
  },
  selectedItem: {
    backgroundColor: hexWithOpacity(colors.primary, 0.1),
    borderBottomColor: colors.primary,
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  optionText: {
    ...textStyles.body,
    color: colors.dark,
  },
  clearOption: {
    backgroundColor: hexWithOpacity(colors.light, 0.3),
  },
  clearOptionText: {
    color: colors.primary,
    fontStyle: "italic",
  },
});
