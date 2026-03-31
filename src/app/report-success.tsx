import ViewContainer from "@/components/atoms/ViewContainer";
import { useAppSelector } from "@/redux/hooks";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import {
  Alert,
  Animated,
  Easing,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const ReportSuccess = () => {
  const { t } = useTranslation();
  const router = useRouter();
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const { themeColors } = useAppSelector((state) => state.theme);

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.15,
          duration: 1000,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1000,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ]),
    ).start();
  }, [pulseAnim]);

  const callDispatchHandler = () => {
    Alert.alert(t("Call Dispatch"), t("Calling dispatch..."));
  };

  const homeHandler = () => router.push("/(tabs)");

  return (
    <ViewContainer>
      <ScrollView
        style={styles.content}
        contentContainerStyle={{ alignItems: "center" }}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.iconWrapper}>
          <Animated.View
            style={[styles.pulseRing, { transform: [{ scale: pulseAnim }] }]}
          />
          <View style={styles.iconContainer}>
            <Ionicons name="checkmark-sharp" size={60} color="#FFFFFF" />
          </View>
        </View>

        <Text style={[styles.title, { color: themeColors.text }]}>
          {t("Help is on the way")}
        </Text>
        <Text style={styles.subtitle}>
          {t(
            "Your location and emergency details have been successfully transmitted to dispatch.",
          )}
        </Text>

        <View
          style={[
            styles.instructionCard,
            { backgroundColor: themeColors.card },
          ]}
        >
          <Text style={[styles.instructionTitle, { color: themeColors.text }]}>
            {t("What to do next:")}
          </Text>

          <View style={styles.instructionRow}>
            <MaterialCommunityIcons
              name="shield-half-full"
              size={24}
              color="#007AFF"
            />
            <Text style={styles.instructionText}>
              {t("Move to a safe distance if you are in immediate danger.")}
            </Text>
          </View>

          <View style={styles.instructionRow}>
            <MaterialCommunityIcons
              name="phone-in-talk"
              size={24}
              color="#007AFF"
            />
            <Text style={styles.instructionText}>
              {t(
                "Keep your phone line open. Dispatch may call you for details.",
              )}
            </Text>
          </View>

          <View style={styles.instructionRow}>
            <MaterialCommunityIcons
              name="car-light-high"
              size={24}
              color="#007AFF"
            />
            <Text style={styles.instructionText}>
              {t("If in a vehicle, turn on your hazard lights.")}
            </Text>
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.callButton}
          activeOpacity={0.8}
          onPress={callDispatchHandler}
        >
          <Ionicons name="call" size={20} color="#FFFFFF" />
          <Text style={styles.callButtonText}>
            {t("Call Dispatch Directly")}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.homeButton}
          activeOpacity={0.8}
          onPress={homeHandler}
        >
          <Ionicons name="home" size={20} color="#1C1C1E" />
          <Text style={styles.homeButtonText}>{t("Return to Home")}</Text>
        </TouchableOpacity>
      </View>
    </ViewContainer>
  );
};

export default ReportSuccess;

const styles = StyleSheet.create({
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  iconWrapper: {
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 30,
    width: 140,
    height: 140,
  },
  pulseRing: {
    position: "absolute",
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: "rgba(52, 199, 89, 0.2)",
  },
  iconContainer: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: "#34C759",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#34C759",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 15,
    elevation: 10,
  },
  title: {
    fontSize: 26,
    fontWeight: "800",
    color: "#1C1C1E",
    marginBottom: 12,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    color: "#8E8E93",
    textAlign: "center",
    lineHeight: 24,
    marginBottom: 30,
    paddingHorizontal: 10,
  },
  instructionCard: {
    width: "100%",
    padding: 20,
    borderRadius: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  instructionTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 16,
  },
  instructionRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
    paddingRight: 20,
  },
  instructionText: {
    fontSize: 15,
    color: "#888",
    marginLeft: 12,
    lineHeight: 22,
    flex: 1,
  },
  footer: {
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  callButton: {
    flexDirection: "row",
    backgroundColor: "#007AFF",
    paddingVertical: 18,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
    marginBottom: 12,
    shadowColor: "#007AFF",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  callButtonText: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "700",
  },
  homeButton: {
    paddingVertical: 18,
    borderRadius: 16,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
    backgroundColor: "#E5E5EA",
  },
  homeButtonText: {
    color: "#1C1C1E",
    fontSize: 17,
    fontWeight: "600",
  },
});
