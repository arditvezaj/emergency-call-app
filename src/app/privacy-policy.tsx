import ViewContainer from "@/components/atoms/ViewContainer";
import { useAppSelector } from "@/redux/hooks";
import { Ionicons } from "@expo/vector-icons";
import * as Linking from "expo-linking";
import { useRouter } from "expo-router";
import { useTranslation } from "react-i18next";
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const PrivacyPolicy = () => {
  const router = useRouter();
  const { t } = useTranslation();
  const { themeColors } = useAppSelector((state) => state.theme);

  const backHandler = () => router.back();

  const handleEmailPress = async () => {
    const email = "arditvezaj1@gmail.com";
    const subject = encodeURIComponent(t("Privacy Policy Question"));
    const body = encodeURIComponent(
      t("Hi, I have a question about the privacy policy. Please help."),
    );
    const url = `mailto:${email}?subject=${subject}&body=${body}`;

    const canOpen = await Linking.canOpenURL(url);
    if (canOpen) {
      await Linking.openURL(url);
    } else {
      Alert.alert(
        t("Unable to open your email"),
        t(
          "Please install an email app or configure your device email settings.",
        ),
      );
    }
  };

  return (
    <ViewContainer>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={backHandler}>
          <Ionicons name="chevron-back" size={28} color={themeColors.text} />
        </TouchableOpacity>
        <Text style={[styles.title, { color: themeColors.text }]}>
          {t("Privacy Policy")}
        </Text>
        <View style={{ width: 32 }} />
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

        <View style={[styles.textCard, { backgroundColor: themeColors.card }]}>
          <Text style={[styles.policyHeading, { color: themeColors.text }]}>
            1. {t("Data Collection")}
          </Text>
          <Text style={styles.policyBody}>
            {t(
              "When you use the SOS feature, we collect your GPS coordinates to provide them to emergency responders. This tracking stops immediately once the report is closed.",
            )}
          </Text>

          <Text style={[styles.policyHeading, { color: themeColors.text }]}>
            2. {t("Medical Information")}
          </Text>
          <Text style={styles.policyBody}>
            {t(
              "Your Medical ID (Blood type, allergies, etc.) is stored on your device. It is only transmitted to dispatched personnel when you trigger an emergency alert.",
            )}
          </Text>

          <Text style={[styles.policyHeading, { color: themeColors.text }]}>
            3. {t("Third Party Sharing")}
          </Text>
          <Text style={styles.policyBody}>
            {t(
              "We share data only with verified emergency dispatch centers. We do not share data with advertisers or social media platforms.",
            )}
          </Text>
        </View>

        <TouchableOpacity
          style={styles.contactButton}
          onPress={handleEmailPress}
        >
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
  title: { fontSize: 20, fontWeight: "700" },
  backButton: { padding: 5, paddingLeft: 0 },
  scrollContent: { paddingHorizontal: 20, paddingBottom: 40 },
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
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },
  policyHeading: {
    fontSize: 17,
    fontWeight: "700",
    color: "#1C1C1E",
    marginBottom: 8,
  },
  policyBody: {
    fontSize: 15,
    color: "#8E8E93",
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
