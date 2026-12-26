import Header from "@/components/atoms/Header";
import ViewContainer from "@/components/ui/ViewContainer";
import { colors } from "@/constants/colors";
import { emergencyTypes, nationalNumberFor } from "@/constants/emergencyTypes";
import { useCurrentLocation } from "@/hooks/useCurrentLocation";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { submitReport } from "@/redux/modules/pending-report/slice";
import { formatCoordinates, UNKNOWN_ADDRESS } from "@/utils/location";
import { callNumber } from "@/utils/phone";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Linking,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

/** How long sending waits for a position that is still being searched. */
const WAIT_FOR_LOCATION_MS = 5000;

const ReportEmergency = () => {
  const [emergencyTypeId, setEmergencyTypeId] = useState<null | string>(null);
  const [lifeInDanger, setLifeInDanger] = useState<boolean | null>(null);
  const [typedAddress, setTypedAddress] = useState("");
  const [details, setDetails] = useState("");
  const [isSending, setIsSending] = useState(false);
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { t } = useTranslation();
  const { themeColors } = useAppSelector((state) => state.theme);
  const hasUnsentReport = useAppSelector((state) => !!state.pendingReport.item);
  const { status, fix, address, retry, waitForFix } = useCurrentLocation();

  const selectedEmergencyType = emergencyTypes.find(
    (item) => item.id === emergencyTypeId,
  );
  const number = nationalNumberFor(selectedEmergencyType?.label);

  const send = async (emergencyType: string) => {
    setIsSending(true);
    const position = await waitForFix(WAIT_FOR_LOCATION_MS);
    const result = await dispatch(
      submitReport({
        emergencyType,
        latitude: position?.latitude ?? 0,
        longitude: position?.longitude ?? 0,
        locationAccuracy: position?.accuracy ?? undefined,
        locationAddress:
          typedAddress.trim() ||
          address ||
          (position ? formatCoordinates(position) : UNKNOWN_ADDRESS),
        details: details.trim(),
        severity: lifeInDanger ? "critical" : undefined,
      }),
    );
    setIsSending(false);

    if (result.status === "sent") {
      router.replace({
        pathname: "/report/[id]",
        params: { id: result.report.id, sent: "1" },
      });
    } else {
      router.replace("/pending-report");
    }
  };

  const handleSendReport = () => {
    if (!selectedEmergencyType) {
      Alert.alert(
        t("Selection Required"),
        t("Please select the type of emergency."),
      );
      return;
    }
    const { label } = selectedEmergencyType;

    if (hasUnsentReport) {
      Alert.alert(
        t("Your last report was not sent"),
        t("Sending this one replaces it."),
        [
          {
            text: t("Open the last report"),
            onPress: () => router.replace("/pending-report"),
          },
          { text: t("Send this one"), onPress: () => send(label) },
        ],
      );
      return;
    }
    void send(label);
  };

  const locationTitle =
    status === "loading"
      ? t("Finding your location…")
      : status === "denied"
        ? t("Location permission denied")
        : status === "unavailable"
          ? t("Could not determine location")
          : (address ?? (fix ? formatCoordinates(fix) : ""));

  return (
    <ViewContainer>
      <Header title="Emergency Details" backButton />

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContainer}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.sectionTitle}>{t("Current Location")}</Text>
          <View
            style={[styles.locationCard, { backgroundColor: themeColors.card }]}
          >
            <View style={styles.locationIconContainer}>
              <Ionicons name="location" size={24} color="#007AFF" />
            </View>
            <View style={styles.locationTextContainer}>
              <View style={styles.locationTitleRow}>
                {status === "loading" && (
                  <ActivityIndicator size="small" color="#007AFF" />
                )}
                <Text
                  style={[styles.locationAddress, { color: themeColors.text }]}
                >
                  {locationTitle}
                </Text>
              </View>
              {status === "found" && (
                <Text style={styles.locationSubtitle}>
                  {fix?.accuracy != null
                    ? t("GPS found, accurate to about {{meters}} m", {
                        meters: Math.round(fix.accuracy),
                      })
                    : t("GPS found")}
                </Text>
              )}
              {status === "loading" && (
                <Text style={styles.locationHint}>
                  {t("You can fill in the rest and send already.")}
                </Text>
              )}
              {(status === "denied" || status === "unavailable") && (
                <>
                  <Text style={styles.locationWarning}>
                    {t(
                      "Responders cannot see where you are. Type the address below or call.",
                    )}
                  </Text>
                  <TouchableOpacity
                    accessibilityRole="button"
                    style={styles.locationAction}
                    onPress={
                      status === "denied"
                        ? () => void Linking.openSettings()
                        : retry
                    }
                  >
                    <Text style={styles.locationActionText}>
                      {status === "denied"
                        ? t("Open settings")
                        : t("Try again")}
                    </Text>
                  </TouchableOpacity>
                </>
              )}
            </View>
          </View>

          {(status === "denied" || status === "unavailable") && (
            <TextInput
              style={[
                styles.textInput,
                styles.addressInput,
                { backgroundColor: themeColors.card, color: themeColors.text },
              ]}
              accessibilityLabel={t("Address or description of the place")}
              placeholder={t("Address or description of the place")}
              placeholderTextColor="#8E8E93"
              value={typedAddress}
              onChangeText={setTypedAddress}
            />
          )}

          <Text style={styles.sectionTitle}>{t("What is the emergency?")}</Text>
          <View style={styles.gridContainer}>
            {emergencyTypes.map((item) => {
              const isSelected = emergencyTypeId === item.id;
              return (
                <TouchableOpacity
                  key={item.id}
                  style={[
                    styles.typeCard,
                    isSelected
                      ? {
                          borderColor: item.color,
                          backgroundColor: `${item.color}15`,
                        }
                      : { backgroundColor: themeColors.card },
                  ]}
                  activeOpacity={0.7}
                  onPress={() => setEmergencyTypeId(item.id)}
                >
                  <MaterialCommunityIcons
                    name={item.icon}
                    size={32}
                    color={isSelected ? item.color : "#8E8E93"}
                  />
                  <Text
                    style={[
                      styles.typeText,
                      isSelected && { color: item.color, fontWeight: "700" },
                    ]}
                  >
                    {t(item.label)}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <Text style={styles.sectionTitle}>
            {t("Is someone's life in danger right now?")}
          </Text>
          <View style={styles.dangerRow}>
            {[true, false].map((value) => {
              const isSelected = lifeInDanger === value;
              const color = value ? colors.primary : "#007AFF";
              return (
                <TouchableOpacity
                  key={String(value)}
                  accessibilityRole="button"
                  accessibilityState={{ selected: isSelected }}
                  style={[
                    styles.dangerOption,
                    { backgroundColor: themeColors.card },
                    isSelected && {
                      borderColor: color,
                      backgroundColor: `${color}15`,
                    },
                  ]}
                  onPress={() => setLifeInDanger(isSelected ? null : value)}
                >
                  <Text
                    style={[
                      styles.dangerText,
                      { color: isSelected ? color : themeColors.text },
                    ]}
                  >
                    {value ? t("Yes") : t("No")}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <Text style={styles.sectionTitle}>
            {t("Additional Details (Optional)")}
          </Text>
          <TextInput
            style={[
              styles.textInput,
              { backgroundColor: themeColors.card, color: themeColors.text },
            ]}
            placeholder={t(
              "E.g., Number of injured people, suspects, hazards...",
            )}
            placeholderTextColor="#8E8E93"
            multiline
            numberOfLines={4}
            value={details}
            onChangeText={setDetails}
            textAlignVertical="top"
          />
        </ScrollView>

        <View
          style={[
            styles.footer,
            {
              backgroundColor: themeColors.bgColor,
              borderTopColor: themeColors.borderColor,
            },
          ]}
        >
          <TouchableOpacity
            style={[
              styles.submitButton,
              isSending && styles.submitButtonDisabled,
            ]}
            activeOpacity={0.8}
            onPress={handleSendReport}
            disabled={isSending}
          >
            {isSending ? (
              <ActivityIndicator color="#FFF" />
            ) : (
              <>
                <Text style={styles.submitButtonText}>{t("Send Report")}</Text>
                <Ionicons name="send" size={20} color="#FFF" />
              </>
            )}
          </TouchableOpacity>
          <TouchableOpacity
            accessibilityRole="button"
            style={styles.callLink}
            onPress={() => callNumber(number)}
          >
            <Ionicons name="call" size={18} color={colors.primary} />
            <Text style={styles.callLinkText}>
              {t("Call {{number}} now", { number })}
            </Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </ViewContainer>
  );
};

export default ReportEmergency;

const styles = StyleSheet.create({
  scrollContainer: {
    padding: 20,
    paddingBottom: 40,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: "600",
    color: "#8E8E93",
    marginBottom: 10,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  locationCard: {
    flexDirection: "row",
    padding: 16,
    borderRadius: 16,
    alignItems: "center",
    marginBottom: 30,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  locationIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#E8F1FF",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },
  locationTextContainer: {
    flex: 1,
    justifyContent: "center",
  },
  locationTitleRow: { flexDirection: "row", alignItems: "center", gap: 10 },
  locationAddress: { flexShrink: 1, fontSize: 16, fontWeight: "700" },
  locationSubtitle: {
    marginTop: 4,
    fontSize: 13,
    color: "#34C759",
    fontWeight: "500",
  },
  locationHint: { marginTop: 4, fontSize: 13, color: "#8E8E93" },
  locationWarning: { marginTop: 4, fontSize: 13, color: colors.primary },
  locationAction: { alignSelf: "flex-start", paddingVertical: 8 },
  locationActionText: { fontSize: 15, fontWeight: "700", color: "#007AFF" },
  addressInput: { height: 56, marginTop: -18, marginBottom: 30 },
  dangerRow: { flexDirection: "row", gap: 12, marginBottom: 30 },
  dangerOption: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: "transparent",
    alignItems: "center",
  },
  dangerText: { fontSize: 16, fontWeight: "700" },
  callLink: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
    paddingTop: 16,
  },
  callLinkText: { color: colors.primary, fontSize: 16, fontWeight: "700" },
  gridContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: 30,
  },
  typeCard: {
    width: "31%",
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: "center",
    marginBottom: 12,
    borderWidth: 2,
    borderColor: "transparent",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  typeText: {
    marginTop: 8,
    fontSize: 13,
    fontWeight: "600",
    color: "#8E8E93",
  },
  textInput: {
    borderRadius: 16,
    padding: 16,
    fontSize: 16,
    height: 120,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  footer: {
    padding: 20,
    borderTopWidth: 1,
  },
  submitButton: {
    flexDirection: "row",
    backgroundColor: colors.primary,
    paddingVertical: 18,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
  },
  submitButtonDisabled: {
    opacity: 0.5,
  },
  submitButtonText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "800",
  },
});
