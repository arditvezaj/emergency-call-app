import { Feather, MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import {
  Alert,
  Dimensions,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const { width } = Dimensions.get("window");

const EmergencyScreen = () => {
  const router = useRouter();

  const handleSOS = () => {
    router.push("/report-accident");
    // Alert.alert(
    //   "SOS Activated",
    //   "Sending emergency signals to all contacts...",
    // );
  };

  const handleCall = (service: any) => {
    Alert.alert(`Calling ${service}`, `Dialing ${service} dispatch...`);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Emergency</Text>
        <Text style={styles.subtitle}>
          Press the SOS button to alert all emergency contacts immediately.
        </Text>
      </View>

      <View style={styles.sosContainer}>
        <TouchableOpacity
          style={styles.sosButton}
          activeOpacity={0.7}
          onPress={handleSOS}
        >
          <View style={styles.sosInnerRing}>
            <Feather name="alert-triangle" size={32} color="#fff" />
            <Text style={styles.sosText}>REPORT ACCIDENT</Text>
          </View>
        </TouchableOpacity>
      </View>

      <Text style={styles.sectionTitle}>Or call directly</Text>
      <View style={styles.servicesContainer}>
        <TouchableOpacity
          style={styles.serviceCard}
          activeOpacity={0.8}
          onPress={() => handleCall("Police")}
        >
          <View style={[styles.iconContainer, { backgroundColor: "#E8F1FF" }]}>
            <MaterialCommunityIcons
              name="police-badge"
              size={32}
              color="#007AFF"
            />
          </View>
          <Text style={styles.serviceText}>Police</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.serviceCard}
          activeOpacity={0.8}
          onPress={() => handleCall("Ambulance")}
        >
          <View style={[styles.iconContainer, { backgroundColor: "#FFEBEA" }]}>
            <MaterialCommunityIcons
              name="ambulance"
              size={32}
              color="#FF3B30"
            />
          </View>
          <Text style={styles.serviceText}>Ambulance</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.serviceCard}
          activeOpacity={0.8}
          onPress={() => handleCall("Firefighters")}
        >
          <View style={[styles.iconContainer, { backgroundColor: "#FFF4E6" }]}>
            <MaterialCommunityIcons
              name="fire-truck"
              size={32}
              color="#FF9500"
            />
          </View>
          <Text style={styles.serviceText}>Fire</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default EmergencyScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F9FA",
    alignItems: "center",
  },
  header: {
    marginTop: 40,
    paddingHorizontal: 30,
    alignItems: "center",
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    color: "#1C1C1E",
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
    backgroundColor: "#FF3B30",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#FF3B30",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.5,
    shadowRadius: 20,
    elevation: 15,
    gap: 6,
  },
  sosText: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "600",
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
  servicesContainer: {
    flexDirection: "row",
    justifyContent: "space-evenly",
    width: "100%",
    paddingHorizontal: 15,
    marginBottom: 50,
  },
  serviceCard: {
    backgroundColor: "#FFFFFF",
    width: width * 0.28,
    paddingVertical: 20,
    borderRadius: 24,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  iconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  serviceText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1C1C1E",
  },
});
