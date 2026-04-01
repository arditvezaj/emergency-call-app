import { useAppSelector } from "@/redux/hooks";
import { formatDate } from "@/utils/date-utils";
import { Ionicons } from "@expo/vector-icons";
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

const medicalData = {
  name: "John Doe",
  dob: "1992-01-15",
  bloodType: "0+",
  weight: "84 kg",
  height: "180 cm",
  allergies: "Nuts",
  medications: "Albuterol",
  conditions: "Asthma",
  organDonor: "Yes",
};

const MedicalIdModal = ({ visible, onClose }: MedicalIdModalProps) => {
  const { t } = useTranslation();
  const { themeColors } = useAppSelector((state) => state.theme);

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <SafeAreaView
        style={[
          styles.modalContainer,
          { backgroundColor: themeColors.bgColor },
        ]}
      >
        <View
          style={[
            styles.header,
            {
              backgroundColor: themeColors.bgColor,
              borderBottomColor: themeColors.borderColor,
            },
          ]}
        >
          <View style={styles.headerTitleContainer}>
            <Ionicons name="medical" size={22} color={themeColors.text} />
            <Text style={[styles.headerTitle, { color: themeColors.text }]}>
              {t("Medical ID")}
            </Text>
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
            <Text style={[styles.profileName, { color: themeColors.text }]}>
              {medicalData.name}
            </Text>
            <Text style={styles.profileDob}>
              {medicalData.dob ? formatDate(medicalData.dob) : ""} (
              {new Date().getFullYear() -
                new Date(medicalData.dob).getFullYear()}
              )
            </Text>
          </View>

          <Text style={styles.sectionTitle}>{t("Medical Conditions")}</Text>
          <View style={[styles.card, { backgroundColor: themeColors.card }]}>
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
          <View style={[styles.card, { backgroundColor: themeColors.card }]}>
            <MedicalIDRow
              label="Blood type"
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
          <View style={[styles.card, { backgroundColor: themeColors.card }]}>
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
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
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
