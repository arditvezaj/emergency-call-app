import type { MaterialIconType } from "@/constants/types";
import { useAppSelector } from "@/redux/hooks";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useTranslation } from "react-i18next";
import { StyleSheet, Text, View } from "react-native";

const INSTRUCTIONS: { icon: MaterialIconType; text: string }[] = [
  {
    icon: "shield-half-full",
    text: "Move to a safe distance if you are in immediate danger.",
  },
  {
    icon: "phone-in-talk",
    text: "Keep your phone line open. Dispatch may call you for details.",
  },
  {
    icon: "car-light-high",
    text: "If in a vehicle, turn on your hazard lights.",
  },
];

const SafetyInstructions = () => {
  const { t } = useTranslation();
  const { themeColors } = useAppSelector((state) => state.theme);

  return (
    <View style={[styles.card, { backgroundColor: themeColors.card }]}>
      <Text style={[styles.title, { color: themeColors.text }]}>
        {t("What to do next:")}
      </Text>
      {INSTRUCTIONS.map(({ icon, text }) => (
        <View key={icon} style={styles.row}>
          <MaterialCommunityIcons name={icon} size={24} color="#007AFF" />
          <Text style={styles.text}>{t(text)}</Text>
        </View>
      ))}
    </View>
  );
};

export default SafetyInstructions;

const styles = StyleSheet.create({
  card: { padding: 16, borderRadius: 16, gap: 14 },
  title: { fontSize: 16, fontWeight: "700" },
  row: { flexDirection: "row", alignItems: "center", gap: 12 },
  text: { flex: 1, fontSize: 15, color: "#888", lineHeight: 22 },
});
