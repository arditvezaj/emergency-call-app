import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { useTranslation } from "react-i18next";
import {
    Modal,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function MedicalIdModal({ visible, onClose }: any) {
  const { t } = useTranslation();
  const medicalData = {
    name: "John Doe",
    dob: "January 15, 1992 (34)",
    bloodType: "O+",
    weight: "185 lbs (84 kg)",
    height: "5' 11\" (180 cm)",
    allergies: "Penicillin, Peanuts",
    medications: "Albuterol Inhaler (As needed)",
    conditions: "Mild Asthma",
    organDonor: "Yes",
    emergencyContact: {
      name: "Jane Doe",
      relation: "Spouse",
      phone: "+1 (555) 987-6543",
    },
  };

  // Reusable component for data rows inside the cards
  const DataRow = ({ label, value, isCritical, isLast }: any) => (
    <View style={[styles.dataRow, !isLast && styles.rowBorder]}>
      <Text style={styles.dataLabel}>{label}</Text>
      <Text style={[styles.dataValue, isCritical && styles.criticalValue]}>
        {value}
      </Text>
    </View>
  );

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet" // Gives a native bottom-sheet look on iOS
      onRequestClose={onClose}
    >
      <SafeAreaView style={styles.modalContainer}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerTitleContainer}>
            <Ionicons name="medical" size={22} color="#000" />
            <Text style={styles.headerTitle}>{t("Medical ID")}</Text>
          </View>
          <TouchableOpacity style={styles.closeButton} onPress={onClose}>
            <Text style={styles.closeText}>Close</Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Profile Summary */}
          <View style={styles.profileSection}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>JD</Text>
            </View>
            <Text style={styles.profileName}>{medicalData.name}</Text>
            <Text style={styles.profileDob}>{medicalData.dob}</Text>
          </View>

          {/* Critical Health Information */}
          <Text style={styles.sectionTitle}>Medical Conditions</Text>
          <View style={styles.card}>
            <DataRow label="Conditions" value={medicalData.conditions} />
            <DataRow
              label="Allergies"
              value={medicalData.allergies}
              isCritical={true}
            />
            <DataRow
              label="Medications"
              value={medicalData.medications}
              isLast={true}
            />
          </View>

          {/* Physical Details */}
          <Text style={styles.sectionTitle}>Physical Details</Text>
          <View style={styles.card}>
            <DataRow
              label="Blood Type"
              value={medicalData.bloodType}
              isCritical={true}
            />
            <DataRow label="Weight" value={medicalData.weight} />
            <DataRow label="Height" value={medicalData.height} isLast={true} />
          </View>

          {/* Other Info */}
          <Text style={styles.sectionTitle}>Other</Text>
          <View style={styles.card}>
            <DataRow
              label="Organ Donor"
              value={medicalData.organDonor}
              isLast={true}
            />
          </View>
        </ScrollView>
      </SafeAreaView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    backgroundColor: "#F8F9FA",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: "#F8F9FA",
    borderBottomWidth: 1,
    borderBottomColor: "#E5E5EA",
  },
  headerTitleContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  headerTitle: {
    fontSize: 19,
    fontWeight: "700",
    marginLeft: 8,
  },
  closeButton: {
    padding: 8,
  },
  closeText: {
    fontSize: 17,
    fontWeight: "600",
    color: "#007AFF",
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  profileSection: {
    alignItems: "center",
    marginTop: 24,
    marginBottom: 30,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#E5E5EA",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  avatarText: {
    fontSize: 28,
    fontWeight: "700",
    color: "#8E8E93",
  },
  profileName: {
    fontSize: 20,
    fontWeight: "700",
    color: "#1C1C1E",
    marginBottom: 4,
  },
  profileDob: {
    fontSize: 14,
    color: "#8E8E93",
    fontWeight: "500",
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#8E8E93",
    marginBottom: 8,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    paddingHorizontal: 16,
    marginBottom: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  dataRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 14,
  },
  rowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: "#F2F2F7",
  },
  dataLabel: {
    fontSize: 16,
    fontWeight: "500",
    color: "#1C1C1E",
    width: "35%", // Ensures labels align perfectly across rows
  },
  dataValue: {
    fontSize: 16,
    color: "#8E8E93",
    flex: 1,
    textAlign: "right",
  },
  criticalValue: {
    color: "#FF3B30",
    fontWeight: "600",
  },
  callButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#34C759", // Green for calling
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#34C759",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 4,
  },
});
