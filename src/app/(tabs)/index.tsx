import NotificationBell from "@/components/atoms/NotificationBell";
import PendingReportBanner from "@/components/molecules/PendingReportBanner";
import ServicesList from "@/components/organisms/ServicesList";
import ViewContainer from "@/components/ui/ViewContainer";
import { colors } from "@/constants/colors";
import { useAppSelector } from "@/redux/hooks";
import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import {
  Animated,
  Easing,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const Emergency = () => {
  const router = useRouter();
  const { t } = useTranslation();
  const { themeColors } = useAppSelector((state) => state.theme);

  const handleSOS = () => router.push("/add-report");

  const pulse = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, {
          toValue: 1.12,
          duration: 900,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(pulse, {
          toValue: 1,
          duration: 900,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ]),
    ).start();
  }, [pulse]);

  return (
    <ViewContainer tabScreen>
      <View>
        <NotificationBell />
      </View>
      <View style={styles.header}>
        <Text style={[styles.title, { color: themeColors.text }]}>
          {t("Emergency")}
        </Text>
        <Text style={styles.subtitle}>
          {t(
            "Press the button to send your location and a report to the nearest emergency center.",
          )}
        </Text>
      </View>

      <PendingReportBanner />

      <View style={styles.sosContainer}>
        <Animated.View style={{ transform: [{ scale: pulse }] }}>
          <TouchableOpacity
            style={styles.sosButton}
            activeOpacity={0.7}
            onPress={handleSOS}
          >
            <View style={styles.sosInnerRing}>
              <Feather name="alert-triangle" size={30} color="#fff" />
              <Text style={styles.sosText}>{t("REPORT EMERGENCY")}</Text>
            </View>
          </TouchableOpacity>
        </Animated.View>
      </View>

      <Text style={styles.sectionTitle}>{t("Or call directly")}</Text>

      <ServicesList />
    </ViewContainer>
  );
};

export default Emergency;

const styles = StyleSheet.create({
  header: {
    marginTop: 40,
    paddingHorizontal: 30,
    alignItems: "center",
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 15,
    color: "#8E8E93",
    textAlign: "center",
    lineHeight: 22,
  },
  sosContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
  },
  sosButton: {
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: "rgba(255, 59, 48, 0.15)",
    justifyContent: "center",
    alignItems: "center",
  },
  sosInnerRing: {
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: colors.primary,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.5,
    shadowRadius: 20,
    elevation: 15,
    gap: 6,
  },
  sosText: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "700",
    textAlign: "center",
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#8E8E93",
    marginBottom: 15,
    alignSelf: "flex-start",
    marginLeft: 25,
  },
});
