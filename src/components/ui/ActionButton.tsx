import { colors } from "@/constants/colors";
import type { IoniconsIconType } from "@/constants/types";
import { useAppSelector } from "@/redux/hooks";
import { Ionicons } from "@expo/vector-icons";
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
} from "react-native";

interface Props {
  title: string;
  onPress: () => void;
  icon?: IoniconsIconType;
  variant?: "call" | "primary" | "secondary" | "danger";
  loading?: boolean;
  disabled?: boolean;
}

const BACKGROUND = {
  call: colors.primary,
  primary: "#007AFF",
  danger: "transparent",
};

const ActionButton = ({
  title,
  onPress,
  icon,
  variant = "primary",
  loading,
  disabled,
}: Props) => {
  const { themeColors } = useAppSelector((state) => state.theme);
  const inactive = loading || disabled;
  const color =
    variant === "secondary"
      ? themeColors.text
      : variant === "danger"
        ? colors.primary
        : "#FFFFFF";

  return (
    <TouchableOpacity
      accessibilityRole="button"
      accessibilityState={{ disabled: !!inactive, busy: !!loading }}
      style={[
        styles.button,
        {
          backgroundColor:
            variant === "secondary" ? themeColors.card : BACKGROUND[variant],
        },
        variant === "secondary" && {
          borderWidth: 1,
          borderColor: themeColors.borderColor,
        },
        variant === "danger" && styles.outlined,
        variant === "call" && styles.large,
        inactive && styles.inactive,
      ]}
      activeOpacity={0.8}
      onPress={onPress}
      disabled={inactive}
    >
      {loading ? (
        <ActivityIndicator color={color} />
      ) : (
        icon && <Ionicons name={icon} size={20} color={color} />
      )}
      <Text style={[styles.text, { color }]}>{title}</Text>
    </TouchableOpacity>
  );
};

export default ActionButton;

const styles = StyleSheet.create({
  button: {
    flexDirection: "row",
    minHeight: 52,
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
  },
  large: { minHeight: 60 },
  outlined: { borderWidth: 1, borderColor: colors.primary },
  inactive: { opacity: 0.5 },
  text: {
    fontSize: 17,
    fontWeight: "700",
    textAlign: "center",
    flexShrink: 1,
  },
});
