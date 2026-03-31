import ViewContainer from "@/components/atoms/ViewContainer";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useTranslation } from "react-i18next";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const PrivacyPolicy = () => {
  const router = useRouter();
  const { t } = useTranslation();

  const backHandler = () => router.back();

  return (
    <ViewContainer>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={backHandler}>
          <Ionicons name="chevron-back" size={28} color="#1C1C1E" />
        </TouchableOpacity>
        <Text style={styles.title}>{t("Privacy Policy")}</Text>
        <View style={{ width: 28 }} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.summaryCard}>
          <View style={styles.summaryHeader}>
            <Ionicons name="shield-checkmark" size={20} color="#34C759" />
            <Text style={styles.summaryTitle}>{t("Our Privacy Promise")}</Text>
          </View>
          <Text style={styles.summaryBody}>
            {t(
              "We only track your location during an active SOS. Your medical data is encrypted and never sold.",
            )}
          </Text>
        </View>

        <View style={styles.textCard}>
          <Text style={styles.policyHeading}>1. {t("Data Collection")}</Text>
          <Text style={styles.policyBody}>
            {t(
              "When you use the SOS feature, we collect your GPS coordinates to provide them to emergency responders. This tracking stops immediately once the report is closed.",
            )}
          </Text>

          <Text style={styles.policyHeading}>
            2. {t("Medical Information")}
          </Text>
          <Text style={styles.policyBody}>
            {t(
              "Your Medical ID (Blood type, allergies, etc.) is stored on your device. It is only transmitted to dispatched personnel when you trigger an emergency alert.",
            )}
          </Text>

          <Text style={styles.policyHeading}>
            3. {t("Third Party Sharing")}
          </Text>
          <Text style={styles.policyBody}>
            {t(
              "We share data only with verified emergency dispatch centers (911/112). We do not share data with advertisers or social media platforms.",
            )}
          </Text>
        </View>

        <TouchableOpacity style={styles.contactButton}>
          <Text style={styles.contactButtonText}>
            {t("Questions? Email Privacy Team")}
          </Text>
        </TouchableOpacity>
        <Text style={styles.versionText}>
          {t("Last Updated:")} {t("March")} 2026
        </Text>
      </ScrollView>
    </ViewContainer>
  );
};

export default PrivacyPolicy;

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  title: { fontSize: 20, fontWeight: "700", color: "#1C1C1E" },
  backButton: { padding: 5, paddingLeft: 0 },
  scrollContent: { paddingHorizontal: 20, paddingBottom: 40 },
  sectionTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#8E8E93",
    marginBottom: 12,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  card: {
    backgroundColor: "#FFF",
    borderRadius: 16,
    paddingHorizontal: 16,
    marginBottom: 25,
    elevation: 2,
    shadowOpacity: 0.05,
  },
  rowBorder: { borderBottomWidth: 1, borderBottomColor: "#F2F2F7" },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFF",
    padding: 12,
    borderRadius: 12,
    marginBottom: 25,
    borderWidth: 1,
    borderColor: "#E5E5EA",
  },
  searchInput: { flex: 1, marginLeft: 10, fontSize: 16 },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: 25,
  },
  categoryCard: {
    width: "48%",
    backgroundColor: "#FFF",
    padding: 20,
    borderRadius: 16,
    alignItems: "center",
    marginBottom: 15,
    elevation: 2,
    shadowOpacity: 0.05,
  },
  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  categoryTitle: { fontSize: 14, fontWeight: "600", color: "#1C1C1E" },
  faqRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 18,
  },
  faqText: { fontSize: 15, color: "#1C1C1E", fontWeight: "500" },
  summaryCard: {
    backgroundColor: "#E8F5E9",
    borderRadius: 16,
    padding: 18,
    marginBottom: 25,
    borderLeftWidth: 4,
    borderLeftColor: "#34C759",
  },
  summaryHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  summaryTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1B5E20",
    marginLeft: 8,
  },
  summaryBody: { fontSize: 14, color: "#2E7D32", lineHeight: 20 },
  textCard: {
    backgroundColor: "#FFF",
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
  },
  policyHeading: {
    fontSize: 17,
    fontWeight: "700",
    color: "#1C1C1E",
    marginBottom: 8,
  },
  policyBody: {
    fontSize: 15,
    color: "#48484A",
    lineHeight: 22,
    marginBottom: 20,
  },
  contactButton: { alignItems: "center", padding: 15 },
  contactButtonText: { color: "#007AFF", fontWeight: "600", fontSize: 15 },
  versionText: {
    textAlign: "center",
    color: "#8E8E93",
    fontSize: 12,
    marginTop: 10,
  },
});
