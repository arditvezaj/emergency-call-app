import { useAppSelector } from "@/redux/hooks";
import { MaterialIcons } from "@expo/vector-icons";
import { useTranslation } from "react-i18next";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Dropdown, MultiSelect } from "react-native-element-dropdown";

export interface MultiSelectOption {
  title: string;
  id: string;
}

interface BaseProps {
  data: MultiSelectOption[];
  placeholder?: string;
  searchPlaceholder?: string;
  label?: string;
  showSearch?: boolean;
}

interface SingleProps extends BaseProps {
  multiple?: false;
  value: string;
  onChange: (selected: string) => void;
}

interface MultiProps extends BaseProps {
  multiple: true;
  value: string[];
  onChange: (selected: string[]) => void;
}

type MultiSelectComponentProps = SingleProps | MultiProps;

const MultiSelectComponent = ({
  data,
  value,
  onChange,
  placeholder,
  searchPlaceholder = "Search",
  label,
  showSearch = true,
  multiple = false,
}: MultiSelectComponentProps) => {
  const { themeColors } = useAppSelector((state) => state.theme);
  const { t } = useTranslation();

  const dropdownStyle = [
    styles.dropdown,
    {
      backgroundColor: themeColors.input,
      borderColor: themeColors.borderColor,
    },
  ];

  const renderItem = (item: MultiSelectOption) => {
    const isSelected = multiple
      ? (value as string[]).includes(item.id)
      : value === item.id;

    return (
      <View
        style={[
          styles.item,
          { backgroundColor: isSelected ? "#f0f0f0" : themeColors.input },
        ]}
      >
        <Text
          style={[
            styles.text,
            { color: isSelected ? "#000" : themeColors.text },
          ]}
        >
          {t(item.title)}
        </Text>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {label && (
        <Text style={[styles.label, { color: themeColors.text }]}>
          {t(label)}
        </Text>
      )}

      {multiple ? (
        <MultiSelect
          style={dropdownStyle}
          placeholderStyle={[styles.text, { color: themeColors.text }]}
          selectedTextStyle={[styles.text, { color: themeColors.text }]}
          inputSearchStyle={[
            styles.inputSearchStyle,
            { color: themeColors.text },
          ]}
          iconStyle={styles.iconStyle}
          data={data}
          labelField="title"
          valueField="id"
          placeholder={t(placeholder || "Select")}
          value={value as string[]}
          search={showSearch}
          searchPlaceholder={t(searchPlaceholder)}
          onChange={(items: string[]) =>
            (onChange as (v: string[]) => void)(items)
          }
          renderItem={renderItem}
          renderSelectedItem={(
            item: MultiSelectOption,
            unSelect?: (item: MultiSelectOption) => void,
          ) => (
            <TouchableOpacity
              style={styles.tag}
              onPress={() => unSelect && unSelect(item)}
            >
              <Text style={styles.tagText}>{t(item.title)}</Text>
              <MaterialIcons name="highlight-remove" size={16} color="red" />
            </TouchableOpacity>
          )}
        />
      ) : (
        <Dropdown
          style={dropdownStyle}
          placeholderStyle={[styles.text, { color: themeColors.text }]}
          selectedTextStyle={[styles.text, { color: themeColors.text }]}
          inputSearchStyle={[
            styles.inputSearchStyle,
            { color: themeColors.text },
          ]}
          iconStyle={styles.iconStyle}
          data={data}
          labelField="title"
          valueField="id"
          placeholder={t(placeholder || "Select")}
          value={t(value as string)}
          search={showSearch}
          searchPlaceholder={t(searchPlaceholder)}
          onChange={(item: MultiSelectOption) =>
            (onChange as (v: string) => void)(item.id)
          }
          renderItem={renderItem}
        />
      )}
    </View>
  );
};

export default MultiSelectComponent;

const styles = StyleSheet.create({
  container: {
    marginBottom: 10,
  },
  label: {
    fontWeight: "500",
    fontSize: 14,
  },
  dropdown: {
    height: 45,
    borderWidth: 1,
    borderRadius: 8,
    marginTop: 5,
    paddingHorizontal: 12,
  },
  text: {
    fontSize: 14,
  },
  iconStyle: {
    width: 20,
    height: 20,
  },
  inputSearchStyle: {
    height: 40,
    fontSize: 14,
  },
  item: {
    padding: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  tag: {
    backgroundColor: "#efefef",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
    borderWidth: 1,
    borderColor: "#efefef",
    marginTop: 8,
    marginRight: 6,
  },
  tagText: {
    color: "#000",
    fontSize: 14,
  },
});
