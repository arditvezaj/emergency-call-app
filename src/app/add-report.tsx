import ViewContainer from "@/components/ui/ViewContainer";
import { colors } from "@/constants/colors";
import { emergencyTypes } from "@/constants/emergencyTypes";
import { useAppSelector } from "@/redux/hooks";
import { useCreateReportMutation } from "@/redux/services/reports/api";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import * as Location from "expo-location";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const ReportEmergency = () => {
  const [latitude, setLatitude] = useState(0);
  const [longitude, setLongitude] = useState(0);
  const [locationAddress, setLocationAddress] = useState("");
  const [loadingLocation, setLoadingLocation] = useState(true);
  const [emergencyType, setEmergencyType] = useState<null | string>(null);
  const [details, setDetails] = useState("");
  const router = useRouter();
  const { t } = useTranslation();
  const { themeColors } = useAppSelector((state) => state.theme);
  const [sendReport] = useCreateReportMutation();

  useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        setLocationAddress(t("Location permission denied"));
        setLoadingLocation(false);
        return;
      }

      try {
        let location = await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.Highest,
        });

        let geocode = await Location.reverseGeocodeAsync({
          latitude: location.coords.latitude,
          longitude: location.coords.longitude,
        });

        if (geocode.length > 0) {
          const { street, city, region, formattedAddress } = geocode[0];

          setLocationAddress(
            formattedAddress || `${street}, ${city}, ${region}`,
          );
          setLongitude(location.coords.longitude);

          setLatitude(location.coords.latitude);
        } else {
          setLongitude(location.coords.longitude);
          setLatitude(location.coords.latitude);
          setLocationAddress(
            `${location.coords.latitude}, ${location.coords.longitude}`,
          );
        }
      } catch (error) {
        setLocationAddress(t("Could not determine location"));
      } finally {
        setLoadingLocation(false);
      }
    })();
  }, []);

  const handleSendReport = async () => {
    if (!emergencyType) {
      Alert.alert(
        t("Selection Required"),
        t("Please select the type of emergency."),
      );
      return;
    }

    try {
      await sendReport({
        userId: "a7032a05-d553-44ae-bbb9-00fe1208eeb2",
        emergencyType,
        latitude,
        longitude,
        locationAddress,
        details,
      });
      router.push("/report-success");
    } catch (error) {
      console.log(error);
    }
  };

  const goBackHandler = () => router.back();

  return (
    <ViewContainer>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContainer}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.header}>
            <TouchableOpacity style={styles.backButton} onPress={goBackHandler}>
              <Ionicons
                name="chevron-back"
                size={28}
                color={themeColors.text}
              />
            </TouchableOpacity>
            <Text style={[styles.title, { color: themeColors.text }]}>
              {t("Emergency Details")}
            </Text>
            <View style={{ width: 32 }} />
          </View>

          <Text style={styles.sectionTitle}>{t("Current Location")}</Text>
          <View
            style={[styles.locationCard, { backgroundColor: themeColors.card }]}
          >
            <View style={styles.locationIconContainer}>
              <Ionicons name="location" size={24} color="#007AFF" />
            </View>
            <View style={styles.locationTextContainer}>
              {loadingLocation ? (
                <View style={styles.locationLoadingContainer}>
                  <ActivityIndicator size="small" color="#007AFF" />
                  <Text
                    style={[
                      styles.locationLoadingText,
                      { color: themeColors.text },
                    ]}
                  >
                    {t("Loading...")}
                  </Text>
                </View>
              ) : (
                <>
                  <Text
                    style={[
                      styles.locationAddress,
                      { color: themeColors.text },
                    ]}
                  >
                    {locationAddress}
                  </Text>
                  <Text style={styles.locationSubtitle}>
                    {t("Exact GPS coordinates acquired")}
                  </Text>
                </>
              )}
            </View>
          </View>

          <Text style={styles.sectionTitle}>{t("What is the emergency?")}</Text>
          <View style={styles.gridContainer}>
            {emergencyTypes.map((item) => {
              const isSelected = emergencyType === item.label;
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
                  onPress={() => setEmergencyType(item.label)}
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
            style={styles.submitButton}
            activeOpacity={0.8}
            onPress={handleSendReport}
          >
            <Text style={styles.submitButtonText}>{t("Send Report")}</Text>
            <Ionicons name="send" size={20} color="#FFF" />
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
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 30,
    marginTop: 10,
  },
  backButton: {
    padding: 5,
    paddingLeft: 0,
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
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
  locationLoadingContainer: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
  },
  locationLoadingText: {
    fontSize: 14,
    fontWeight: "600",
  },
  locationAddress: {
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 4,
  },
  locationSubtitle: {
    fontSize: 13,
    color: "#34C759",
    fontWeight: "500",
  },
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
  submitButtonText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "800",
  },
});
