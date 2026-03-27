import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import * as Location from "expo-location";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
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
import { SafeAreaView } from "react-native-safe-area-context";

type IconName = React.ComponentProps<typeof MaterialCommunityIcons>["name"];

const accidentTypes: {
  id: string;
  label: string;
  icon: IconName;
  color: string;
}[] = [
  { id: "crash", label: "Car Crash", icon: "car-emergency", color: "#FF9500" },
  { id: "medical", label: "Medical", icon: "medical-bag", color: "#FF3B30" },
  { id: "fire", label: "Fire", icon: "fire", color: "#FF453A" },
  { id: "violence", label: "Violence", icon: "run-fast", color: "#5E5CE6" },
  { id: "rescue", label: "Rescue", icon: "lifebuoy", color: "#34C759" },
  { id: "other", label: "Other", icon: "alert-circle", color: "#8E8E93" },
];

const ReportAccidentScreen = () => {
  const [locationAddress, setLocationAddress] = useState(
    "Fetching location...",
  );
  const [loadingLocation, setLoadingLocation] = useState(true);
  const [selectedType, setSelectedType] = useState<null | string>(null);
  const [details, setDetails] = useState("");
  const router = useRouter();

  useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        setLocationAddress("Location permission denied");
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
          const { street, city, region } = geocode[0];
          setLocationAddress(
            `${street || "Unknown Street"}, ${city || region}`,
          );
        } else {
          setLocationAddress(
            `${location.coords.latitude.toFixed(4)}, ${location.coords.longitude.toFixed(4)}`,
          );
        }
      } catch (error) {
        setLocationAddress("Could not determine location");
      } finally {
        setLoadingLocation(false);
      }
    })();
  }, []);

  const handleSendReport = () => {
    if (!selectedType) {
      Alert.alert("Selection Required", "Please select the type of emergency.");
      return;
    }
    router.push("/report-success");
  };

  const goBackHandler = () => {
    router.back();
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContainer}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.header}>
            <TouchableOpacity style={styles.backButton} onPress={goBackHandler}>
              <Ionicons name="chevron-back" size={28} color="#1C1C1E" />
            </TouchableOpacity>
            <Text style={styles.title}>Emergency Details</Text>
            <View style={{ width: 28 }} />
          </View>

          <Text style={styles.sectionTitle}>Current Location</Text>
          <View style={styles.locationCard}>
            <View style={styles.locationIconContainer}>
              <Ionicons name="location" size={24} color="#007AFF" />
            </View>
            <View style={styles.locationTextContainer}>
              {loadingLocation ? (
                <View style={styles.locationLoadingContainer}>
                  <ActivityIndicator size="small" color="#007AFF" />
                  <Text style={styles.locationLoadingText}>Loading...</Text>
                </View>
              ) : (
                <>
                  <Text style={styles.locationAddress}>{locationAddress}</Text>
                  <Text style={styles.locationSubtitle}>
                    Exact GPS coordinates acquired
                  </Text>
                </>
              )}
            </View>
          </View>

          <Text style={styles.sectionTitle}>What is the emergency?</Text>
          <View style={styles.gridContainer}>
            {accidentTypes.map((item) => {
              const isSelected = selectedType === item.label;
              return (
                <TouchableOpacity
                  key={item.id}
                  style={[
                    styles.typeCard,
                    isSelected && {
                      borderColor: item.color,
                      backgroundColor: `${item.color}15`,
                    },
                  ]}
                  activeOpacity={0.7}
                  onPress={() => setSelectedType(item.label)}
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
                    {item.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <Text style={styles.sectionTitle}>Additional Details (Optional)</Text>
          <TextInput
            style={styles.textInput}
            placeholder="E.g., Number of injured people, suspects, hazards..."
            placeholderTextColor="#8E8E93"
            multiline
            numberOfLines={4}
            value={details}
            onChangeText={setDetails}
            textAlignVertical="top"
          />
        </ScrollView>

        <View style={styles.footer}>
          <TouchableOpacity
            style={styles.submitButton}
            activeOpacity={0.8}
            onPress={handleSendReport}
          >
            <Text style={styles.submitButtonText}>Send Emergency Report</Text>
            <Ionicons
              name="send"
              size={20}
              color="#FFF"
              style={{ marginLeft: 8 }}
            />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default ReportAccidentScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F9FA",
  },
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
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    color: "#1C1C1E",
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
    backgroundColor: "#FFFFFF",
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
    color: "#8E8E93",
  },
  locationAddress: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1C1C1E",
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
    backgroundColor: "#FFFFFF",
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
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    fontSize: 16,
    color: "#1C1C1E",
    height: 120,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  footer: {
    padding: 20,
    backgroundColor: "#F8F9FA",
    borderTopWidth: 1,
    borderTopColor: "#E5E5EA",
  },
  submitButton: {
    flexDirection: "row",
    backgroundColor: "#FF3B30",
    paddingVertical: 18,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#FF3B30",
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
