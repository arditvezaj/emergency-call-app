import { useAppSelector } from "@/redux/hooks";
import { useGetProfileQuery } from "@/redux/services/profile/api";
import { formatDate } from "@/utils/date-utils";
import { Ionicons } from "@expo/vector-icons";
import { differenceInYears } from "date-fns";
import { useTranslation } from "react-i18next";
import {
  Image,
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

const MedicalIdModal = ({ visible, onClose }: MedicalIdModalProps) => {
  const { t } = useTranslation();
  const { themeColors } = useAppSelector((state) => state.theme);
  const { data: profile } = useGetProfileQuery({});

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
            {profile?.photoUri ? (
              <Image source={{ uri: profile.photoUri }} style={styles.avatar} />
            ) : (
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>
                  {(profile?.fullName ?? "")
                    .split(" ")
                    .slice(0, 2)
                    .map((name: string) => name.charAt(0))
                    .join("")}
                </Text>
              </View>
            )}
            <Text style={[styles.profileName, { color: themeColors.text }]}>
              {profile?.fullName}
            </Text>
            <Text style={styles.profileDob}>
              {profile?.dateOfBirth
                ? `${formatDate(profile.dateOfBirth)} (${differenceInYears(
                    new Date(),
                    new Date(profile.dateOfBirth),
                  )})`
                : ""}
            </Text>
          </View>

          <Text style={styles.sectionTitle}>{t("Medical Conditions")}</Text>
          <View style={[styles.card, { backgroundColor: themeColors.card }]}>
            <MedicalIDRow
              label="Conditions"
              value={profile?.conditions?.map((c: string) => t(c)).join(", ")}
            />
            <MedicalIDRow
              label="Allergies"
              value={profile?.allergies?.map((a: string) => t(a)).join(", ")}
              isCritical={true}
            />
            <MedicalIDRow
              label="Medications"
              value={profile?.medications}
              isLast={true}
            />
          </View>

          <Text style={styles.sectionTitle}>{t("Physical Details")}</Text>
          <View style={[styles.card, { backgroundColor: themeColors.card }]}>
            <MedicalIDRow
              label="Blood type"
              value={profile?.bloodType ? t(profile.bloodType) : ""}
              isCritical={true}
            />
            <MedicalIDRow
              label="Weight"
              value={profile?.weight ? `${profile?.weight} kg` : ""}
            />
            <MedicalIDRow
              label="Height"
              value={profile?.height ? `${profile?.height} cm` : ""}
              isLast={true}
            />
          </View>

          {/* <Text style={styles.sectionTitle}>{t("Other")}</Text>
          <View style={[styles.card, { backgroundColor: themeColors.card }]}>
            <MedicalIDRow
              label="Organ Donor"
              value={profile?.organDonor}
              isLast={true}
            />
          </View> */}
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
