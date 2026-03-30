import { IoniconsIconType } from "@/constants/types";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { useTranslation } from "react-i18next";
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

interface CategoryProps {
  id: string;
  title: string;
  icon: IoniconsIconType;
  color: string;
  bgColor: string;
}

const HelpCenter = () => {
  const { t } = useTranslation();

  const categories: CategoryProps[] = [
    {
      id: "1",
      title: "Getting Started",
      icon: "rocket-outline",
      color: "#007AFF",
      bgColor: "#E8F1FF",
    },
    {
      id: "2",
      title: "Emergency SOS",
      icon: "alert-circle-outline",
      color: "#FF3B30",
      bgColor: "#FFEBEA",
    },
    {
      id: "3",
      title: "Medical ID",
      icon: "medical-outline",
      color: "#FF9500",
      bgColor: "#FFF4E6",
    },
    {
      id: "4",
      title: "Location Privacy",
      icon: "location-outline",
      color: "#34C759",
      bgColor: "#E8F5E9",
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton}>
          <Ionicons name="chevron-back" size={28} color="#1C1C1E" />
        </TouchableOpacity>
        <Text style={styles.title}>{t("Help Center")}</Text>
        <View style={{ width: 28 }} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={20} color="#8E8E93" />
          <TextInput
            style={styles.searchInput}
            placeholder="How can we help?"
            placeholderTextColor="#8E8E93"
          />
        </View>

        <Text style={styles.sectionTitle}>{t("Categories")}</Text>
        <View style={styles.grid}>
          {categories.map((cat) => (
            <TouchableOpacity key={cat.id} style={styles.categoryCard}>
              <View
                style={[styles.iconContainer, { backgroundColor: cat.bgColor }]}
              >
                <Ionicons name={cat.icon} size={24} color={cat.color} />
              </View>
              <Text style={styles.categoryTitle}>{t(cat.title)}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.sectionTitle}>{t("Popular Questions")}</Text>
        <View style={styles.card}>
          {[
            "How do I add a contact?",
            "Is my data shared with police?",
            "How to trigger SOS silently?",
          ].map((q, i) => (
            <TouchableOpacity
              key={i}
              style={[styles.faqRow, i !== 2 && styles.rowBorder]}
            >
              <Text style={styles.faqText}>{t(q)}</Text>
              <Ionicons name="chevron-forward" size={18} color="#C7C7CC" />
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default HelpCenter;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F8F9FA" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  title: { fontSize: 20, fontWeight: "700", color: "#1C1C1E" },
  backButton: {
    padding: 5,
  },
  scrollContent: { paddingHorizontal: 20, paddingBottom: 40 },
  sectionTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#8E8E93",
    marginBottom: 12,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },

  // Card Styles
  card: {
    backgroundColor: "#FFF",
    borderRadius: 16,
    paddingHorizontal: 16,
    marginBottom: 25,
    elevation: 2,
    shadowOpacity: 0.05,
  },
  rowBorder: { borderBottomWidth: 1, borderBottomColor: "#F2F2F7" },

  // Help Center Specific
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

  // Privacy Specific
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
