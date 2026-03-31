import { useAppSelector } from "@/redux/hooks";
import { Ionicons } from "@expo/vector-icons";
import { useTranslation } from "react-i18next";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface ContactCardProps {
  id: string;
  name: string;
  relation: string;
  phone: string;
}

const ContactCard = ({ item }: { item: ContactCardProps }) => {
  const { t } = useTranslation();
  const { themeColors } = useAppSelector((state) => state.theme);

  return (
    <View style={[styles.card, { backgroundColor: themeColors.card }]}>
      <View style={styles.contactHeader}>
        <View style={styles.avatarContainer}>
          <Text style={styles.avatarText}>{item.name.charAt(0)}</Text>
        </View>
        <View style={styles.infoContainer}>
          <Text style={[styles.contactName, { color: themeColors.text }]}>
            {item.name}
          </Text>
          <Text style={styles.relationText}>{t(item.relation)}</Text>
          <Text style={styles.phoneText}>{item.phone}</Text>
        </View>
        <TouchableOpacity style={styles.callButton}>
          <Ionicons name="call" size={20} color="#FFFFFF" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default ContactCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    elevation: 2,
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    shadowColor: "#000",
  },
  contactHeader: { flexDirection: "row", alignItems: "center" },
  avatarContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#F2F2F7",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  avatarText: { fontWeight: "700", color: "#737375", fontSize: 17 },
  infoContainer: { flex: 1 },
  contactName: { fontSize: 16, fontWeight: "700", color: "#1C1C1E" },
  relationText: { fontSize: 13, color: "#8E8E93" },
  phoneText: { fontSize: 13, color: "#007AFF", marginTop: 2 },
  callButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#34C759",
    justifyContent: "center",
    alignItems: "center",
  },
});
