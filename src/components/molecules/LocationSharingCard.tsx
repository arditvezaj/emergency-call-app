import type { Report } from "@/constants/types";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import {
  startSharing,
  stopSharing,
} from "@/redux/modules/location-sharing/slice";
import { Ionicons } from "@expo/vector-icons";
import * as Location from "expo-location";
import { useTranslation } from "react-i18next";
import {
  Linking,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const LocationSharingCard = ({ report }: { report: Report }) => {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const { themeColors } = useAppSelector((state) => state.theme);
  const { report: shared, blocked } = useAppSelector(
    (state) => state.locationSharing,
  );
  const isSharing = shared?.id === report.id;

  const toggleHandler = async () => {
    if (isSharing) {
      dispatch(stopSharing());
      return;
    }
    const permission = await Location.requestForegroundPermissionsAsync();
    if (permission.granted) dispatch(startSharing(report));
    else void Linking.openSettings();
  };

  return (
    <View style={[styles.card, { backgroundColor: themeColors.card }]}>
      <Ionicons
        name={isSharing ? "navigate-circle" : "navigate-circle-outline"}
        size={32}
        color={isSharing ? "#34C759" : "#8E8E93"}
      />
      <View style={styles.texts}>
        <Text style={[styles.title, { color: themeColors.text }]}>
          {isSharing
            ? t("Sharing your live location")
            : t("Live location is off")}
        </Text>
        <Text style={styles.text}>
          {isSharing
            ? t(
                "The center sees where you are while the app is open. Stop if you leave the place of the emergency.",
              )
            : blocked
              ? t("The app may not use your location. Allow it in settings.")
              : t("Share it only if you are at the place of the emergency.")}
        </Text>
      </View>
      <TouchableOpacity
        accessibilityRole="button"
        style={styles.button}
        onPress={toggleHandler}
      >
        <Text style={styles.buttonText}>
          {isSharing ? t("Stop") : t("Share")}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default LocationSharingCard;

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderRadius: 16,
    gap: 12,
  },
  texts: { flex: 1, gap: 2 },
  title: { fontSize: 15, fontWeight: "700" },
  text: { fontSize: 13, color: "#8E8E93", lineHeight: 18 },
  button: { padding: 10 },
  buttonText: { color: "#007AFF", fontSize: 16, fontWeight: "700" },
});
