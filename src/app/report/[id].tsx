import Header from "@/components/atoms/Header";
import ContactsMessage from "@/components/molecules/ContactsMessage";
import LocationSharingCard from "@/components/molecules/LocationSharingCard";
import ReportTimeline from "@/components/molecules/ReportTimeline";
import SafetyInstructions from "@/components/molecules/SafetyInstructions";
import ActionButton from "@/components/ui/ActionButton";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import ViewContainer from "@/components/ui/ViewContainer";
import { colors } from "@/constants/colors";
import { nationalNumberFor } from "@/constants/emergencyTypes";
import { isOpen, STATUS_COLORS } from "@/constants/reportStatus";
import type { IoniconsIconType, ReportDetails } from "@/constants/types";
import { useRegisterPush } from "@/hooks/useRegisterPush";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { stopSharing } from "@/redux/modules/location-sharing/slice";
import {
  useCancelReportMutation,
  useGetReportQuery,
} from "@/redux/services/reports/api";
import { getErrorMessage, getStatus } from "@/utils/api-error";
import { formatDate, formatHour } from "@/utils/date-utils";
import { callNumber } from "@/utils/phone";
import { Ionicons } from "@expo/vector-icons";
import { useIsFocused } from "@react-navigation/native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  Alert,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

const POLL_MS = 10_000;

/** Never claims more than the server confirmed. */
const summarize = (
  report: ReportDetails,
): { icon: IoniconsIconType; title: string; text: string; color: string } => {
  const color = STATUS_COLORS[report.status].text;
  switch (report.status) {
    case "In Progress":
      return {
        icon: "car-sport",
        title: "Help is on the way",
        text: "The center is responding to your report.",
        color,
      };
    case "Resolved":
      return {
        icon: "checkmark-circle",
        title: "Report closed",
        text: "The center marked this report as resolved. Call if you still need help.",
        color,
      };
    case "Cancelled":
      return {
        icon: "close-circle",
        title: "Report cancelled",
        text: "Nobody is responding to this report. Call if you need help.",
        color,
      };
    default:
      return report.centerId
        ? {
            icon: "mail-unread",
            title: "Report received",
            text: "The center has your report but has not confirmed that help is coming. Call if it is urgent.",
            color,
          }
        : {
            icon: "warning",
            title: "Please call now",
            text: "Your report was received, but no center has it yet. Call to be sure that help comes.",
            color: colors.primary,
          };
  }
};

const ReportScreen = () => {
  const { id, sent } = useLocalSearchParams<{ id: string; sent?: string }>();
  const { t } = useTranslation();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const isFocused = useIsFocused();
  const { themeColors } = useAppSelector((state) => state.theme);
  const sharedId = useAppSelector((state) => state.locationSharing.report?.id);
  const [open, setOpen] = useState(true);

  const {
    currentData: report,
    error,
    refetch,
  } = useGetReportQuery(id, {
    pollingInterval: isFocused && open ? POLL_MS : 0,
    skipPollingIfUnfocused: true,
    refetchOnMountOrArgChange: true,
    refetchOnFocus: true,
    refetchOnReconnect: true,
  });
  const [cancelReport, { isLoading: isCancelling }] = useCancelReportMutation();
  const [refreshing, setRefreshing] = useState(false);
  const registerPush = useRegisterPush();

  const status = report?.status;
  useEffect(() => {
    if (!status) return;
    setOpen(isOpen(status));
    if (!isOpen(status) && sharedId === id) dispatch(stopSharing());
  }, [dispatch, id, sharedId, status]);

  const number =
    report?.center?.emergencyPhoneNumber ||
    report?.center?.phoneNumber ||
    nationalNumberFor(report?.emergencyType);

  const callHandler = () => callNumber(number);
  // Someone can answer now, so this is when updates are worth asking for
  const canGetUpdates = !!report?.centerId && isOpen(report.status);
  useEffect(() => {
    if (canGetUpdates) void registerPush({ ask: true });
  }, [canGetUpdates, registerPush]);

  const homeHandler = () => router.dismissTo("/(tabs)");

  const refreshHandler = async () => {
    setRefreshing(true);
    await refetch();
    setRefreshing(false);
  };

  const confirmedCancel = async () => {
    try {
      await cancelReport(id).unwrap();
    } catch (cancelError) {
      const alreadyResponding = getStatus(cancelError) === 409;
      Alert.alert(
        t("The report was not cancelled"),
        alreadyResponding
          ? t(
              "The center is already handling this report. Call them if you do not need help.",
            )
          : getErrorMessage(cancelError),
        [
          { text: t("Close"), style: "cancel" },
          { text: t("Call"), onPress: callHandler },
        ],
      );
    }
  };

  const cancelHandler = () =>
    Alert.alert(
      t("Cancel this report?"),
      t("Only do this if it was a false alarm. Nobody will come to help."),
      [
        { text: t("Keep report"), style: "cancel" },
        {
          text: t("It was a false alarm"),
          style: "destructive",
          onPress: confirmedCancel,
        },
      ],
    );

  const callButton = (
    <ActionButton
      variant="call"
      icon="call"
      title={
        report?.center
          ? t("Call {{name}}", { name: report.center.centerName })
          : t("Call {{number}} now", { number })
      }
      onPress={callHandler}
    />
  );

  if (!report) {
    if (!error) return <LoadingSpinner />;
    return (
      <ViewContainer>
        <Header title="Report" backButton />
        <View style={styles.content}>
          <Text style={[styles.text, { color: themeColors.text }]}>
            {t("Could not load the report.")} {getErrorMessage(error)}
          </Text>
          {callButton}
          <ActionButton
            icon="refresh"
            title={t("Try again")}
            onPress={refetch}
          />
        </View>
      </ViewContainer>
    );
  }

  const summary = summarize(report);

  return (
    <ViewContainer>
      <Header title={report.emergencyType} backButton={!sent} />
      <ScrollView
        contentContainerStyle={styles.content}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={refreshHandler}
            tintColor={themeColors.text}
          />
        }
      >
        {!!error && (
          <Text accessibilityRole="alert" style={styles.offline}>
            {t("This may be out of date.")} {getErrorMessage(error)}
          </Text>
        )}

        <View style={styles.summary} accessibilityLiveRegion="polite">
          <Ionicons name={summary.icon} size={64} color={summary.color} />
          <Text style={[styles.title, { color: themeColors.text }]}>
            {t(summary.title)}
          </Text>
          <Text style={styles.text}>{t(summary.text)}</Text>
        </View>

        {callButton}

        {!!report.note && (
          <View style={styles.note}>
            <Text style={styles.noteTitle}>{t("Note from Center")}</Text>
            <Text style={styles.noteText}>{report.note}</Text>
          </View>
        )}

        {open && <LocationSharingCard report={report} />}
        {open && <ContactsMessage report={report} />}
        {!!sent && open && <SafetyInstructions />}

        <View style={[styles.card, { backgroundColor: themeColors.card }]}>
          <Text style={[styles.cardTitle, { color: themeColors.text }]}>
            {t("Report Details")}
          </Text>
          <Text style={styles.detail}>
            {formatDate(report.createdAt)} - {formatHour(report.createdAt)}
          </Text>
          <Text style={styles.detail}>{t(report.locationAddress)}</Text>
          {!!report.details && (
            <Text style={[styles.detail, { color: themeColors.text }]}>
              {report.details}
            </Text>
          )}
        </View>

        <ReportTimeline events={report.timeline} />

        {report.status === "Active" && (
          <ActionButton
            variant="danger"
            icon="close"
            title={t("Cancel false alarm")}
            loading={isCancelling}
            onPress={cancelHandler}
          />
        )}
        <ActionButton
          variant="secondary"
          icon="home"
          title={t("Return to Home")}
          onPress={homeHandler}
        />
      </ScrollView>
    </ViewContainer>
  );
};

export default ReportScreen;

const styles = StyleSheet.create({
  content: { paddingHorizontal: 20, paddingBottom: 40, gap: 16 },
  offline: {
    padding: 12,
    borderRadius: 12,
    overflow: "hidden",
    backgroundColor: "#FFF4E6",
    color: "#8A4B00",
    fontSize: 14,
    fontWeight: "600",
  },
  summary: { alignItems: "center", gap: 8 },
  title: { fontSize: 26, fontWeight: "800", textAlign: "center" },
  text: {
    fontSize: 16,
    color: "#8E8E93",
    textAlign: "center",
    lineHeight: 24,
  },
  note: {
    padding: 16,
    borderRadius: 16,
    gap: 6,
    backgroundColor: "#FFF4E6",
  },
  noteTitle: { fontSize: 13, fontWeight: "700", color: "#B25E00" },
  noteText: { fontSize: 16, color: "#1C1C1E", lineHeight: 22 },
  card: { padding: 16, borderRadius: 16, gap: 6 },
  cardTitle: { fontSize: 16, fontWeight: "700" },
  detail: { fontSize: 14, color: "#8E8E93", lineHeight: 20 },
});
