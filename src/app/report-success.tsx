import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useEffect, useRef } from "react";
import {
    Alert,
    Animated,
    Easing,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const ReportSuccess = () => {
  const router = useRouter();
  const pulseAnim = useRef(new Animated.Value(1)).current;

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
    // TODO: Call dispatch
    Alert.alert("Call Dispatch", "Calling dispatch...");
  };

  const homeHandler = () => {
    router.back();
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.iconWrapper}>
          <Animated.View
            style={[styles.pulseRing, { transform: [{ scale: pulseAnim }] }]}
          />
          <View style={styles.iconContainer}>
            <Ionicons name="checkmark-sharp" size={60} color="#FFFFFF" />
          </View>
        </View>

        <Text style={styles.title}>Help is on the way</Text>
        <Text style={styles.subtitle}>
          Your location and emergency details have been successfully transmitted
          to dispatch.
        </Text>

        <View style={styles.instructionCard}>
          <Text style={styles.instructionTitle}>What to do next:</Text>

          <View style={styles.instructionRow}>
            <MaterialCommunityIcons
              name="shield-half-full"
              size={24}
              color="#007AFF"
            />
            <Text style={styles.instructionText}>
              Move to a safe distance if you are in immediate danger.
            </Text>
          </View>

          <View style={styles.instructionRow}>
            <MaterialCommunityIcons
              name="phone-in-talk"
              size={24}
              color="#007AFF"
            />
            <Text style={styles.instructionText}>
              Keep your phone line open. Dispatch may call you for details.
            </Text>
          </View>

          <View style={styles.instructionRow}>
            <MaterialCommunityIcons
              name="car-light-high"
              size={24}
              color="#007AFF"
            />
            <Text style={styles.instructionText}>
              If in a vehicle, turn on your hazard lights.
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.callButton}
          activeOpacity={0.8}
          onPress={callDispatchHandler}
        >
          <Ionicons name="call" size={20} color="#FFFFFF" />
          <Text style={styles.callButtonText}>Call Dispatch Directly</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.homeButton}
          activeOpacity={0.8}
          onPress={homeHandler}
        >
          <Text style={styles.homeButtonText}>Return to Home</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default ReportSuccess;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F9FA",
  },
  content: {
    flex: 1,
    alignItems: "center",
    paddingHorizontal: 24,
    paddingTop: 60,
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
    backgroundColor: "rgba(52, 199, 89, 0.2)", // Light green pulse
  },
  iconContainer: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: "#34C759", // Solid green
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#34C759",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 15,
    elevation: 10,
  },
  title: {
    fontSize: 28,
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
    marginBottom: 40,
    paddingHorizontal: 10,
  },
  instructionCard: {
    backgroundColor: "#FFFFFF",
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
    color: "#1C1C1E",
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
    color: "#3A3A3C",
    marginLeft: 12,
    lineHeight: 22,
    flex: 1,
  },
  footer: {
    padding: 24,
    paddingBottom: 40,
  },
  callButton: {
    flexDirection: "row",
    backgroundColor: "#007AFF", // Blue for secondary emergency action
    paddingVertical: 18,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
    shadowColor: "#007AFF",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  callButtonText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "700",
    marginLeft: 10,
  },
  homeButton: {
    paddingVertical: 18,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#E5E5EA",
  },
  homeButtonText: {
    color: "#1C1C1E",
    fontSize: 16,
    fontWeight: "600",
  },
});
