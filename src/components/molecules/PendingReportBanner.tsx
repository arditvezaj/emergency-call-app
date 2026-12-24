import { colors } from "@/constants/colors";
import { useAppSelector } from "@/redux/hooks";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useTranslation } from "react-i18next";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

const PendingReportBanner = () => {
  const { t } = useTranslation();
  const router = useRouter();
  const item = useAppSelector((state) => state.pendingReport.item);

  if (!item) return null;

  return (
    <TouchableOpacity
      accessibilityRole="button"
      style={styles.banner}
      activeOpacity={0.8}
      onPress={() => router.push("/pending-report")}
    >
      <Ionicons name="cloud-offline" size={24} color="#FFFFFF" />
      <View style={styles.texts}>
        <Text style={styles.title}>{t("Not sent yet")}</Text>
        <Text style={styles.text}>
          {t(item.payload.emergencyType)} · {t("Tap to call or try again")}
        </Text>
      </View>
      <Ionicons name="chevron-forward" size={20} color="#FFFFFF" />
    </TouchableOpacity>
  );
};

export default PendingReportBanner;

const styles = StyleSheet.create({
  banner: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginHorizontal: 20,
    marginVertical: 8,
    padding: 14,
    borderRadius: 16,
    backgroundColor: colors.primary,
  },
  texts: { flex: 1 },
  title: { color: "#FFFFFF", fontSize: 16, fontWeight: "800" },
  text: { color: "#FFFFFF", fontSize: 13, marginTop: 2 },
});
