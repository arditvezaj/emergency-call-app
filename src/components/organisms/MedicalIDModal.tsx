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
import MedicalIDRow from "../atoms/MedicalIDRow";

interface MedicalIdModalProps {
  visible: boolean;
  onClose: () => void;
}

interface DataRowProps {
  label: string;
  value: string;
  isCritical?: boolean;
  isLast?: boolean;
}

const MedicalIdModal = ({ visible, onClose }: MedicalIdModalProps) => {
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

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <SafeAreaView style={styles.modalContainer}>
        <View style={styles.header}>
          <View style={styles.headerTitleContainer}>
            <Ionicons name="medical" size={22} color="#000" />
            <Text style={styles.headerTitle}>{t("Medical ID")}</Text>
          </View>
          <TouchableOpacity style={styles.closeButton} onPress={onClose}>
            <Text style={styles.closeText}>{t("Close")}</Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          <View style={styles.profileSection}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>
                {medicalData.name.charAt(0) +
                  medicalData.name.split(" ")[1].charAt(0)}
              </Text>
            </View>
            <Text style={styles.profileName}>{medicalData.name}</Text>
            <Text style={styles.profileDob}>{medicalData.dob}</Text>
          </View>

          <Text style={styles.sectionTitle}>{t("Medical Conditions")}</Text>
          <View style={styles.card}>
            <MedicalIDRow label="Conditions" value={medicalData.conditions} />
            <MedicalIDRow
              label="Allergies"
              value={medicalData.allergies}
              isCritical={true}
            />
            <MedicalIDRow
              label="Medications"
              value={medicalData.medications}
              isLast={true}
            />
          </View>

          <Text style={styles.sectionTitle}>{t("Physical Details")}</Text>
          <View style={styles.card}>
            <MedicalIDRow
              label="Blood Type"
              value={medicalData.bloodType}
              isCritical={true}
            />
            <MedicalIDRow label="Weight" value={medicalData.weight} />
            <MedicalIDRow
              label="Height"
              value={medicalData.height}
              isLast={true}
            />
          </View>

          <Text style={styles.sectionTitle}>{t("Other")}</Text>
          <View style={styles.card}>
            <MedicalIDRow
              label="Organ Donor"
              value={medicalData.organDonor}
              isLast={true}
            />
          </View>
        </ScrollView>
      </SafeAreaView>
    </Modal>
  );
};

export default MedicalIdModal;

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
  callButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#34C759",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#34C759",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 4,
  },
});
