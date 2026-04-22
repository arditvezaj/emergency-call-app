import { emergencyTypes } from "@/constants/emergencyTypes";
import { Report } from "@/constants/types";
import { useAppSelector } from "@/redux/hooks";
import { formatDate, formatHour } from "@/utils/date-utils";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { useTranslation } from "react-i18next";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import ModalContainer from "../ui/ModalContainer";

interface Props {
  item: Report;
  showModal: boolean;
  toggleModal: () => void;
}

type StatusConfig = { badge: object; text: object; dot: string };

const getStatusConfig = (status: string): StatusConfig => {
  switch (status) {
    case "Active":
      return { badge: styles.badgeActive, text: styles.textActive, dot: "#FF9500" };
    case "In Progress":
      return { badge: styles.badgeInProgress, text: styles.textInProgress, dot: "#007AFF" };
    default:
      return { badge: styles.badgeResolved, text: styles.textResolved, dot: "#34C759" };
  }
};

const ReportDetailsModal = ({ item, showModal, toggleModal }: Props) => {
  const { t } = useTranslation();
  const { themeColors } = useAppSelector((state) => state.theme);
  const { badge, text, dot } = getStatusConfig(item.status);
  const typeInfo = emergencyTypes.find((e) => e.label === item.emergencyType);
  const iconName = typeInfo?.icon ?? "alert-circle";
  const iconColor = typeInfo?.color ?? "#8E8E93";

  return (
    <ModalContainer
      showModal={showModal}
      toggleModal={toggleModal}
      title="Report Details"
    >
      <ScrollView>
        <View style={[styles.hero, { backgroundColor: `${iconColor}12` }]}>
          <View style={[styles.heroAccent, { backgroundColor: iconColor }]} />
          <View
            style={[styles.heroIconWrap, { backgroundColor: `${iconColor}22` }]}
          >
            <MaterialCommunityIcons
              name={iconName}
              size={26}
              color={iconColor}
            />
          </View>
          <View style={styles.heroContent}>
            <Text
              style={[styles.heroTitle, { color: themeColors.text }]}
              numberOfLines={1}
            >
              {t(item.emergencyType)}
            </Text>
            {/* <Text style={styles.heroSub}>{formatDate(item.createdAt)}</Text> */}
          </View>
          <View style={[styles.heroBadge, badge]}>
            <View style={[styles.heroBadgeDot, { backgroundColor: dot }]} />
            <Text style={[styles.heroBadgeText, text]}>
              {t(item.status)}
            </Text>
          </View>
        </View>

        <View style={[styles.infoCard, { backgroundColor: themeColors.card }]}>
          <View style={styles.infoRow}>
            <View
              style={[styles.infoIconBox, { backgroundColor: "#34C75918" }]}
            >
              <Ionicons name="pricetag-outline" size={16} color="#34C759" />
            </View>
            <View style={styles.infoTextGroup}>
              <Text style={styles.infoLabel}>{t("Report ID")}</Text>
              <Text style={[styles.infoValue, { color: themeColors.text }]}>
                {item.id}
              </Text>
            </View>
          </View>

          <View
            style={[
              styles.divider,
              { backgroundColor: themeColors.borderColor },
            ]}
          />

          <View style={styles.infoRow}>
            <View
              style={[styles.infoIconBox, { backgroundColor: "#007AFF18" }]}
            >
              <Ionicons name="calendar-outline" size={16} color="#007AFF" />
            </View>
            <View style={styles.infoTextGroup}>
              <Text style={styles.infoLabel}>{t("Date & Time")}</Text>
              <Text style={[styles.infoValue, { color: themeColors.text }]}>
                {formatDate(item.createdAt) +
                  " - " +
                  formatHour(item.createdAt)}
              </Text>
            </View>
          </View>

          <View
            style={[
              styles.divider,
              { backgroundColor: themeColors.borderColor },
            ]}
          />

          <View style={styles.infoRow}>
            <View
              style={[styles.infoIconBox, { backgroundColor: "#FF950018" }]}
            >
              <Ionicons name="location-outline" size={16} color="#FF9500" />
            </View>
            <View style={styles.infoTextGroup}>
              <Text style={styles.infoLabel}>{t("Location")}</Text>
              <Text style={[styles.infoValue, { color: themeColors.text }]}>
                {item.locationAddress}
              </Text>
            </View>
          </View>
        </View>

        {!!item.details && (
          <>
            <View
              style={[
                styles.divider,
                { backgroundColor: themeColors.borderColor },
              ]}
            />
            <View
              style={[
                styles.detailsCard,
                { backgroundColor: themeColors.card },
              ]}
            >
              <View style={styles.detailsHeader}>
                <View
                  style={[styles.infoIconBox, { backgroundColor: "#5E5CE618" }]}
                >
                  <Ionicons
                    name="document-text-outline"
                    size={16}
                    color="#5E5CE6"
                  />
                </View>
                <Text style={styles.infoLabel}>{t("Additional Details")}</Text>
              </View>
              <Text style={[styles.detailsText, { color: themeColors.text }]}>
                {item.details}
              </Text>
            </View>
          </>
        )}

        {!!item.note && (
          <>
            <View
              style={[
                styles.divider,
                { backgroundColor: themeColors.borderColor },
              ]}
            />
            <View
              style={[
                styles.detailsCard,
                { backgroundColor: "#FFF4E6" },
              ]}
            >
              <View style={styles.detailsHeader}>
                <View
                  style={[styles.infoIconBox, { backgroundColor: "#FF950018" }]}
                >
                  <Ionicons
                    name="chatbubble-outline"
                    size={16}
                    color="#FF9500"
                  />
                </View>
                <Text style={[styles.infoLabel, { color: "#FF9500" }]}>
                  {t("Note from Center")}
                </Text>
              </View>
              <Text style={[styles.detailsText, { color: "#1C1C1E" }]}>
                {item.note}
              </Text>
            </View>
          </>
        )}
      </ScrollView>
    </ModalContainer>
  );
};

export default ReportDetailsModal;

const styles = StyleSheet.create({
  hero: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 14,
    overflow: "hidden",
    paddingVertical: 14,
    paddingRight: 14,
    marginBottom: 12,
    gap: 12,
  },
  heroAccent: {
    width: 4,
    alignSelf: "stretch",
    borderRadius: 2,
    marginLeft: 2,
  },
  heroIconWrap: {
    width: 46,
    height: 46,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  heroContent: {
    flex: 1,
    gap: 3,
  },
  heroTitle: {
    fontSize: 16,
    fontWeight: "700",
  },
  heroSub: {
    fontSize: 12,
    color: "#8E8E93",
    fontWeight: "500",
  },
  heroBadge: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 5,
    paddingHorizontal: 12,
    borderRadius: 20,
    gap: 6,
  },
  heroBadgeDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
  },
  heroBadgeText: {
    fontSize: 13,
    fontWeight: "700",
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
  textActive: {
    color: "#FF9500",
  },
  textInProgress: {
    color: "#007AFF",
  },
  textResolved: {
    color: "#34C759",
  },
  infoCard: {
    borderRadius: 14,
    paddingHorizontal: 14,
    marginBottom: 12,
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 13,
    gap: 12,
  },
  infoIconBox: {
    width: 34,
    height: 34,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  infoTextGroup: {
    flex: 1,
    gap: 2,
  },
  infoLabel: {
    fontSize: 12,
    fontWeight: "500",
    color: "#8E8E93",
  },
  infoValue: {
    fontSize: 14,
    fontWeight: "600",
  },
  divider: {
    height: 1,
    width: "100%",
  },
  detailsCard: {
    borderRadius: 14,
    padding: 14,
    gap: 10,
  },
  detailsHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  detailsText: {
    fontSize: 14,
    fontWeight: "400",
    lineHeight: 20,
  },
});
