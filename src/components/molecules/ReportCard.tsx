import { emergencyTypes } from "@/constants/emergencyTypes";
import { Report } from "@/constants/types";
import { useAppSelector } from "@/redux/hooks";
import { formatDate } from "@/utils/date-utils";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import ReportDetailsModal from "./ReportDetailsModal";

type StatusConfig = {
  badge: object;
  text: object;
};

const getStatusConfig = (status: string): StatusConfig => {
  switch (status) {
    case "Active":
      return { badge: styles.badgeActive, text: styles.statusTextActive };
    case "In Progress":
      return {
        badge: styles.badgeInProgress,
        text: styles.statusTextInProgress,
      };
    default:
      return { badge: styles.badgeResolved, text: styles.statusTextResolved };
  }
};

const ReportCard = ({ item }: { item: Report }) => {
  const [showModal, setShowModal] = useState(false);
  const { t } = useTranslation();
  const { themeColors } = useAppSelector((state) => state.theme);

  const typeInfo = emergencyTypes.find((e) => e.label === item.emergencyType);
  const { badge, text } = getStatusConfig(item.status);

  return (
    <>
      <TouchableOpacity
        style={[styles.card, { backgroundColor: themeColors.card }]}
        activeOpacity={0.8}
        onPress={() => setShowModal(true)}
      >
        <View
          style={[
            styles.iconContainer,
            { backgroundColor: `${typeInfo?.color}15` },
          ]}
        >
          <MaterialCommunityIcons
            name={typeInfo?.icon ?? "alert-circle"}
            size={28}
            color={typeInfo?.color ?? "#8E8E93"}
          />
        </View>

        <View style={styles.detailsContainer}>
          <Text style={[styles.reportType, { color: themeColors.text }]}>
            {t(item.emergencyType)}
          </Text>
          <Text style={styles.reportDate}>{formatDate(item.createdAt)}</Text>
          <View style={styles.locationRow}>
            <Ionicons name="location-outline" size={14} color="#8E8E93" />
            <Text style={styles.reportLocation} numberOfLines={1}>
              {item.locationAddress}
            </Text>
          </View>
        </View>

        <View style={styles.statusContainer}>
          <View style={[styles.statusBadge, badge]}>
            <Text style={[styles.statusText, text]}>{t(item.status)}</Text>
          </View>
          <Ionicons
            name="chevron-forward"
            size={20}
            color="#C7C7CC"
            style={{ marginTop: 8 }}
          />
        </View>
      </TouchableOpacity>

      <ReportDetailsModal
        item={item}
        showModal={showModal}
        toggleModal={() => setShowModal(false)}
      />
    </>
  );
};

export default ReportCard;

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  iconContainer: {
    width: 52,
    height: 52,
    borderRadius: 26,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },
  detailsContainer: {
    flex: 1,
    justifyContent: "center",
  },
  reportType: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1C1C1E",
    marginBottom: 4,
  },
  reportDate: {
    fontSize: 13,
    color: "#8E8E93",
    marginBottom: 6,
  },
  locationRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  reportLocation: {
    fontSize: 13,
    color: "#8E8E93",
    marginLeft: 4,
    flexShrink: 1,
  },
  statusContainer: {
    alignItems: "flex-end",
    justifyContent: "center",
    marginLeft: 10,
  },
  statusBadge: {
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 8,
  },
  badgeActive: {
    backgroundColor: "#FFF4E6",
  },
  badgeInProgress: {
    backgroundColor: "#E8F1FF",
  },
  badgeResolved: {
    backgroundColor: "#E8F5E9",
  },
  statusText: {
    fontSize: 12,
    fontWeight: "700",
  },
  statusTextActive: {
    color: "#FF9500",
  },
  statusTextInProgress: {
    color: "#007AFF",
  },
  statusTextResolved: {
    color: "#34C759",
  },
});
