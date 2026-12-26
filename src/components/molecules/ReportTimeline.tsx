import type { ReportEvent } from "@/constants/types";
import { useAppSelector } from "@/redux/hooks";
import { formatDate, formatHour } from "@/utils/date-utils";
import { useTranslation } from "react-i18next";
import { StyleSheet, Text, View } from "react-native";

const LABELS: Record<ReportEvent["type"], string> = {
  created: "Report received",
  assigned: "Sent to a center",
  status_changed: "Status changed",
  location_updated: "Location updated",
  cancelled: "Report cancelled",
};

const ReportTimeline = ({ events }: { events: ReportEvent[] }) => {
  const { t } = useTranslation();
  const { themeColors } = useAppSelector((state) => state.theme);

  // Live sharing adds many of these in a row; the last one is enough
  const visible = events.filter(
    (event, index) =>
      event.type !== "location_updated" ||
      events[index + 1]?.type !== "location_updated",
  );
  if (visible.length === 0) return null;

  return (
    <View style={[styles.card, { backgroundColor: themeColors.card }]}>
      <Text style={[styles.title, { color: themeColors.text }]}>
        {t("Timeline")}
      </Text>
      {visible.map((event) => (
        <View key={event.createdAt + event.type} style={styles.row}>
          <View style={styles.dot} />
          <View style={styles.texts}>
            <Text style={[styles.label, { color: themeColors.text }]}>
              {event.type === "status_changed" && event.toStatus
                ? t(event.toStatus)
                : t(LABELS[event.type])}
            </Text>
            {!!event.note && <Text style={styles.text}>{event.note}</Text>}
            <Text style={styles.text}>
              {formatDate(event.createdAt)} - {formatHour(event.createdAt)}
            </Text>
          </View>
        </View>
      ))}
    </View>
  );
};

export default ReportTimeline;

const styles = StyleSheet.create({
  card: { padding: 16, borderRadius: 16, gap: 14 },
  title: { fontSize: 16, fontWeight: "700" },
  row: { flexDirection: "row", gap: 12 },
  dot: {
    width: 10,
    height: 10,
    marginTop: 5,
    borderRadius: 5,
    backgroundColor: "#007AFF",
  },
  texts: { flex: 1, gap: 2 },
  label: { fontSize: 15, fontWeight: "600" },
  text: { fontSize: 13, color: "#8E8E93" },
});
