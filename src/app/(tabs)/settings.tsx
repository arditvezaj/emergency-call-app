import ViewContainer from "@/components/atoms/ViewContainer";
import SettingItem from "@/components/molecules/SettingsItem";
import { colors } from "@/constants/colors";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { saveTheme } from "@/redux/modules/theme/slice";
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const Settings = () => {
  const [notifications, setNotifications] = useState(true);
  const [locationSharing, setLocationSharing] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const dispatch = useAppDispatch();
  const { mode } = useAppSelector((state) => state.theme);

  const toggleTheme = () =>
    dispatch(saveTheme(mode === "dark" ? "light" : "dark"));

  return (
    <ViewContainer>
      <Text style={styles.title}>Settings</Text>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <TouchableOpacity style={styles.profileCard} activeOpacity={0.8}>
          <View style={styles.profileAvatar}>
            <Text style={styles.profileInitials}>JD</Text>
          </View>
          <View style={styles.profileInfo}>
            <Text style={styles.profileName}>John Doe</Text>
            <Text style={styles.profileSubtitle}>
              Blood: O+ • Allergies: None
            </Text>
          </View>
          <View style={styles.editIconContainer}>
            <Ionicons name="pencil" size={16} color="#007AFF" />
          </View>
        </TouchableOpacity>

        <Text style={styles.sectionTitle}>Emergency Setup</Text>
        <View style={styles.card}>
          <SettingItem
            icon="people"
            color="#FF9500"
            bgColor="#FFF4E6"
            label="Emergency Contacts"
          />
          <SettingItem
            icon="medical"
            color={colors.primary}
            bgColor="#FFEBEA"
            label="Medical ID"
          />
          <SettingItem
            icon="location"
            color="#007AFF"
            bgColor="#E8F1FF"
            label="Real-time Tracking"
            type="switch"
            value={locationSharing}
            onPress={() => setLocationSharing(!locationSharing)}
            isLast={true}
          />
        </View>

        <Text style={styles.sectionTitle}>App Preferences</Text>
        <View style={styles.card}>
          <SettingItem
            icon="notifications"
            color="#5E5CE6"
            bgColor="#EFEFFB"
            label="Alert Notifications"
            type="switch"
            value={notifications}
            onPress={() => setNotifications(!notifications)}
          />
          <SettingItem
            icon="moon"
            color="#1C1C1E"
            bgColor="#F2F2F7"
            label="Dark Mode"
            type="switch"
            value={darkMode}
            onPress={() => setDarkMode(!darkMode)}
            isLast={true}
          />
        </View>

        <Text style={styles.sectionTitle}>Support</Text>
        <View style={styles.card}>
          <SettingItem
            icon="help-circle"
            color="#8E8E93"
            bgColor="#F2F2F7"
            label="Help Center"
          />
          <SettingItem
            icon="shield-checkmark"
            color="#34C759"
            bgColor="#E8F5E9"
            label="Privacy Policy"
            isLast={true}
          />
        </View>

        <TouchableOpacity style={styles.logoutCard} activeOpacity={0.8}>
          <Ionicons name="log-out-outline" size={22} color={colors.primary} />
          <Text style={styles.logoutText}>Log Out</Text>
        </TouchableOpacity>

        <Text style={styles.versionText}>App Version 2.4.0</Text>
      </ScrollView>
    </ViewContainer>
  );
};

export default Settings;

const styles = StyleSheet.create({
  title: {
    marginTop: 10,
    marginBottom: 25,
    textAlign: "center",
    fontSize: 20,
    fontWeight: "700",
    color: "#1C1C1E",
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  profileCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    marginBottom: 30,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  profileAvatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: "#007AFF",
    justifyContent: "center",
    alignItems: "center",
  },
  profileInitials: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "700",
  },
  profileInfo: {
    flex: 1,
    marginLeft: 16,
  },
  profileName: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1C1C1E",
    marginBottom: 4,
  },
  profileSubtitle: {
    fontSize: 13,
    color: "#8E8E93",
    fontWeight: "500",
  },
  editIconContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#E8F1FF",
    justifyContent: "center",
    alignItems: "center",
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#8E8E93",
    marginBottom: 10,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    paddingHorizontal: 16,
    marginBottom: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  logoutCard: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    paddingVertical: 16,
    marginTop: 10,
    borderWidth: 1,
    borderColor: "#FFEBEA",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  logoutText: {
    color: colors.primary,
    fontSize: 16,
    fontWeight: "700",
    marginLeft: 8,
  },
  versionText: {
    textAlign: "center",
    color: "#8E8E93",
    fontSize: 13,
    marginTop: 24,
    fontWeight: "500",
  },
});
