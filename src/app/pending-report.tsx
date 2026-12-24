import Header from "@/components/atoms/Header";
import ActionButton from "@/components/ui/ActionButton";
import ViewContainer from "@/components/ui/ViewContainer";
import { colors } from "@/constants/colors";
import { nationalNumberFor } from "@/constants/emergencyTypes";
import { useSendPending } from "@/hooks/useSendPending";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { discardPendingReport } from "@/redux/modules/pending-report/slice";
import { formatDate, formatHour } from "@/utils/date-utils";
import { callNumber } from "@/utils/phone";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useTranslation } from "react-i18next";
import { Alert, ScrollView, StyleSheet, Text, View } from "react-native";

const PendingReport = () => {
  const { t } = useTranslation();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { themeColors } = useAppSelector((state) => state.theme);
  const { item, sending, needsConfirmation, rejection } = useAppSelector(
    (state) => state.pendingReport,
  );
  const sendPending = useSendPending();

  const closeHandler = () => router.dismissTo("/(tabs)");

  const discardHandler = () =>
    Alert.alert(
      t("Delete this report?"),
      t("It was not sent. Nobody has been alerted."),
      [
        { text: t("Keep"), style: "cancel" },
        {
          text: t("Delete"),
          style: "destructive",
          onPress: () => {
            void dispatch(discardPendingReport());
            closeHandler();
          },
        },
      ],
    );

  if (!item) {
    return (
      <ViewContainer>
        <Header title="Report" backButton />
        <Text style={styles.text}>{t("There is no unsent report.")}</Text>
      </ViewContainer>
    );
  }

  const number = nationalNumberFor(item.payload.emergencyType);
  const createdAt = new Date(item.createdAt).toISOString();

  return (
    <ViewContainer>
      <ScrollView contentContainerStyle={styles.content}>
        <Ionicons name="cloud-offline" size={72} color={colors.primary} />
        <Text style={[styles.title, { color: themeColors.text }]}>
          {t("Not sent yet")}
        </Text>
        <Text style={styles.text}>
          {rejection
            ? `${t("The server did not accept your report.")} ${rejection}`
            : needsConfirmation
              ? t("This report is old. Do you still need help?")
              : t(
                  "Nobody has received your report. Call now. The app keeps trying to send it while it is open.",
                )}
        </Text>

        <View style={styles.full}>
          <ActionButton
            variant="call"
            icon="call"
            title={t("Call {{number}} now", { number })}
            onPress={() => callNumber(number)}
          />
        </View>

        <View style={[styles.card, { backgroundColor: themeColors.card }]}>
          <Text style={[styles.cardTitle, { color: themeColors.text }]}>
            {t(item.payload.emergencyType)}
          </Text>
          <Text style={styles.cardText}>
            {formatDate(createdAt)} - {formatHour(createdAt)}
          </Text>
          <Text style={styles.cardText}>{t(item.payload.locationAddress)}</Text>
          {!!item.payload.details && (
            <Text style={styles.cardText}>{item.payload.details}</Text>
          )}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <ActionButton
          icon="refresh"
          title={
            sending
              ? t("Sending…")
              : needsConfirmation
                ? t("Yes, send it now")
                : t("Try again")
          }
          loading={sending}
          onPress={() => sendPending({ confirmed: true })}
        />
        <ActionButton
          variant="secondary"
          icon="home"
          title={t("Return to Home")}
          onPress={closeHandler}
        />
        <ActionButton
          variant="danger"
          icon="trash-outline"
          title={t("Delete report")}
          disabled={sending}
          onPress={discardHandler}
        />
      </View>
    </ViewContainer>
  );
};

export default PendingReport;

const styles = StyleSheet.create({
  content: { padding: 20, alignItems: "center", gap: 16 },
  full: { width: "100%" },
  title: { fontSize: 28, fontWeight: "800", textAlign: "center" },
  text: {
    fontSize: 16,
    lineHeight: 24,
    color: "#8E8E93",
    textAlign: "center",
  },
  card: { width: "100%", padding: 16, borderRadius: 16, gap: 6 },
  cardTitle: { fontSize: 17, fontWeight: "700" },
  cardText: { fontSize: 14, color: "#8E8E93" },
  footer: { paddingHorizontal: 20, paddingVertical: 10, gap: 10 },
});
