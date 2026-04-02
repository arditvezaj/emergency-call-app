import { IoniconsIconType } from "@/constants/types";
import { useAppSelector } from "@/redux/hooks";
import { Ionicons } from "@expo/vector-icons";
import {
  Platform,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

interface SettingItemProps {
  icon: IoniconsIconType;
  color: string;
  bgColor: string;
  label: string;
  value?: boolean;
  type?: "switch";
  onPress?: () => void;
  isLast?: boolean;
}

const SettingItem = ({
  icon,
  color,
  bgColor,
  label,
  value,
  type,
  onPress,
  isLast,
}: SettingItemProps) => {
  const { themeColors } = useAppSelector((state) => state.theme);

  return (
    <TouchableOpacity
      style={[
        styles.settingRow,
        !isLast && styles.rowBorder,
        { borderBottomColor: themeColors.borderColor },
      ]}
      onPress={onPress}
      disabled={type === "switch"}
      activeOpacity={0.7}
    >
      <View style={[styles.iconContainer, { backgroundColor: bgColor }]}>
        <Ionicons name={icon} size={20} color={color} />
      </View>
      <View style={styles.textContainer}>
        <Text style={[styles.settingLabel, { color: themeColors.text }]}>
          {label}
        </Text>
      </View>
      {type === "switch" ? (
        <Switch
          value={value}
          onValueChange={onPress}
          trackColor={{ false: "#E5E5EA", true: "#34C759" }}
          thumbColor={
            Platform.OS === "ios" ? "#FFFFFF" : value ? "#FFFFFF" : "#F4F3F4"
          }
        />
      ) : (
        <Ionicons name="chevron-forward" size={20} color="#C7C7CC" />
      )}
    </TouchableOpacity>
  );
};

export default SettingItem;

const styles = StyleSheet.create({
  settingRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
  },
  rowBorder: {
    borderBottomWidth: 1,
    // borderBottomColor: "#F2F2F7",
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },
  textContainer: {
    flex: 1,
  },
  settingLabel: {
    fontSize: 16,
    fontWeight: "500",
    color: "#1C1C1E",
  },
});
