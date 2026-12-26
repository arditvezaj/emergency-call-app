import Header from "@/components/atoms/Header";
import DeleteAccountComponent from "@/components/molecules/DeleteAccountComponent";
import SettingItem from "@/components/molecules/SettingsItem";
import ChangeLanguage from "@/components/organisms/ChangeLanguage";
import DeleteAccountModal from "@/components/organisms/DeleteAccountModal";
import EmergencyContactsModal from "@/components/organisms/EmergencyContacts";
import MedicalIdModal from "@/components/organisms/MedicalIDModal";
import ViewContainer from "@/components/ui/ViewContainer";
import { colors } from "@/constants/colors";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { saveTheme } from "@/redux/modules/theme/slice";
import { useLogoutSessionMutation } from "@/redux/services/auth/api";
import { useRemovePushTokenMutation } from "@/redux/services/notifications/api";
import { useGetProfileQuery } from "@/redux/services/profile/api";
import { useLogoutMutation } from "@/redux/services/storage/api";
import i18n from "@/utils/i18n";
import { registeredPushToken } from "@/hooks/useRegisterPush";
import { Ionicons } from "@expo/vector-icons";
import Constants from "expo-constants";
import { useRouter } from "expo-router";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const LANGUAGES = [
  { code: "sq", label: "Albanian", flag: "🇦🇱" },
  { code: "en", label: "English", flag: "🇬🇧" },
  { code: "sr", label: "Serbian", flag: "Sr" },
];

const Settings = () => {
  // const [notifications, setNotifications] = useState(true);
  // const [locationSharing, setLocationSharing] = useState(true);
  const [langModalVisible, setLangModalVisible] = useState(false);
  const [medicalIdVisible, setMedicalIdVisible] = useState(false);
  const [emergencyContactsVisible, setEmergencyContactsVisible] =
    useState(false);
  const [showDeleteAccountModal, setShowDeleteAccountModal] = useState(false);
  const dispatch = useAppDispatch();
  const router = useRouter();
  const { mode, themeColors } = useAppSelector((state) => state.theme);
  const { t } = useTranslation();
  const { data: profile } = useGetProfileQuery({});

  const [logout] = useLogoutMutation();
  const [logoutSession] = useLogoutSessionMutation();
  const [removePushToken] = useRemovePushTokenMutation();

  const currentLang =
    LANGUAGES.find((l: { code: string }) => l.code === i18n.language) ??
    LANGUAGES[0];

  const toggleTheme = () =>
    dispatch(saveTheme(mode === "dark" ? "light" : "dark"));
  const toggleDeleteAccountModal = () =>
    setShowDeleteAccountModal((prev: boolean) => !prev);

  const editProfileHandler = () => router.push("/edit-profile");
  const helpCenterHandler = () => router.push("/help-center");
  const privacyPolicyHandler = () => router.push("/privacy-policy");

  const logoutHandler = async () => {
    const token = registeredPushToken();
    // The results do not matter: the session on this phone ends either way
    await Promise.all([token && removePushToken(token), logoutSession()]);
    await logout();
  };

  const fullName = profile?.fullName ?? "";
  const nameParts = fullName.trim().split(" ");
  const firstName = nameParts[0] ?? "";
  const lastName = nameParts[1] ?? "";
  const initials =
    (firstName.charAt(0) + lastName.charAt(0)).toUpperCase() || "?";

  return (
    <ViewContainer tabScreen>
      <Header title="Settings" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View
          style={[styles.profileCard, { backgroundColor: themeColors.card }]}
        >
          {profile?.photoUri ? (
            <Image
              source={{ uri: profile.photoUri }}
              style={styles.profileAvatar}
            />
          ) : (
            <View style={styles.profileAvatar}>
              <Text style={styles.profileInitials}>{initials}</Text>
            </View>
          )}
          <View style={styles.profileInfo}>
            <Text style={[styles.profileName, { color: themeColors.text }]}>
              {fullName || "—"}
            </Text>
            <Text style={styles.profileSubtitle}>
              {t("Blood type")}:{" "}
              <Text style={styles.bloodType}>{profile?.bloodType ? t(profile.bloodType) : "-"}</Text>
            </Text>
          </View>
          <TouchableOpacity
            style={styles.editIconContainer}
            onPress={editProfileHandler}
          >
            <Ionicons name="pencil" size={18} color="#007AFF" />
          </TouchableOpacity>
        </View>

        <Text style={styles.sectionTitle}>{t("Emergency Setup")}</Text>
        <View style={[styles.card, { backgroundColor: themeColors.card }]}>
          <SettingItem
            icon="people"
            color="#FF9500"
            bgColor="#FFF4E6"
            label={t("Emergency Contacts")}
            onPress={() => setEmergencyContactsVisible(true)}
          />
          <SettingItem
            icon="medical"
            color={colors.primary}
            bgColor="#FFEBEA"
            label={t("Medical ID")}
            onPress={() => setMedicalIdVisible(true)}
            isLast={true}
          />
          {/* <SettingItem
            icon="location"
            color="#007AFF"
            bgColor="#E8F1FF"
            label={t("Real-time Tracking")}
            type="switch"
            value={locationSharing}
            onPress={() => setLocationSharing(!locationSharing)}
            isLast={true}
          /> */}
        </View>

        <Text style={styles.sectionTitle}>{t("App Preferences")}</Text>
        <View style={[styles.card, { backgroundColor: themeColors.card }]}>
          {/* <SettingItem
            icon="notifications"
            color="#5E5CE6"
            bgColor="#EFEFFB"
            label={t("Alert Notifications")}
            type="switch"
            value={notifications}
            onPress={() => setNotifications(!notifications)}
          /> */}
          <SettingItem
            icon="moon"
            color="#1C1C1E"
            bgColor="#F2F2F7"
            label={t("Dark Mode")}
            type="switch"
            value={mode === "dark"}
            onPress={() => toggleTheme()}
          />
          <TouchableOpacity
            style={[styles.settingRow, styles.rowLast]}
            activeOpacity={0.7}
            onPress={() => setLangModalVisible(true)}
          >
            <View
              style={[styles.langIconContainer, { backgroundColor: "#E8F5E9" }]}
            >
              <Ionicons name="language" size={20} color="#34C759" />
            </View>
            <View style={styles.langTextContainer}>
              <Text style={[styles.langLabel, { color: themeColors.text }]}>
                {t("Language")}
              </Text>
            </View>
            <Text style={styles.langValue}>
              {currentLang.flag} {t(currentLang.label)}
            </Text>
            <Ionicons
              name="chevron-forward"
              size={20}
              color="#C7C7CC"
              style={styles.langChevron}
            />
          </TouchableOpacity>
        </View>

        <Text style={styles.sectionTitle}>{t("Security")}</Text>
        <View style={[styles.card, { backgroundColor: themeColors.card }]}>
          <SettingItem
            icon="key"
            color="#5E5CE6"
            bgColor="#EFEFFB"
            label={t("Change password")}
            onPress={() => router.push("/change-password")}
            isLast={true}
          />
        </View>

        <Text style={styles.sectionTitle}>{t("Support")}</Text>
        <View style={[styles.card, { backgroundColor: themeColors.card }]}>
          <SettingItem
            icon="help-circle"
            color="#8E8E93"
            bgColor="#F2F2F7"
            label={t("Help Center")}
            onPress={helpCenterHandler}
          />
          <SettingItem
            icon="shield-checkmark"
            color="#34C759"
            bgColor="#E8F5E9"
            label={t("Privacy Policy")}
            onPress={privacyPolicyHandler}
          />
          <DeleteAccountComponent toggleModal={toggleDeleteAccountModal} />
        </View>

        <TouchableOpacity
          onPress={logoutHandler}
          style={[
            styles.logoutCard,
            {
              backgroundColor: themeColors.card,
            },
          ]}
          activeOpacity={0.8}
        >
          <Ionicons name="log-out-outline" size={22} color={colors.primary} />
          <Text style={styles.logoutText}>{t("Log Out")}</Text>
        </TouchableOpacity>

        <Text style={styles.versionText}>{t("App Version")} {Constants.expoConfig?.version}</Text>
      </ScrollView>
      <ChangeLanguage
        langModalVisible={langModalVisible}
        setLangModalVisible={setLangModalVisible}
      />
      <MedicalIdModal
        visible={medicalIdVisible}
        onClose={() => setMedicalIdVisible(false)}
      />
      <EmergencyContactsModal
        visible={emergencyContactsVisible}
        onClose={() => setEmergencyContactsVisible(false)}
      />
      <DeleteAccountModal
        showDeleteAccountModal={showDeleteAccountModal}
        toggleDeleteAccountModal={toggleDeleteAccountModal}
        logoutHandler={logoutHandler}
      />
    </ViewContainer>
  );
};

export default Settings;

const styles = StyleSheet.create({
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  profileCard: {
    flexDirection: "row",
    alignItems: "center",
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
  },
  profileSubtitle: {
    fontSize: 13,
    color: "#8E8E93",
    fontWeight: "500",
  },
  bloodType: { fontWeight: "800", fontSize: 16, color: colors.primary },
  editIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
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
    borderRadius: 16,
    paddingVertical: 16,
    marginTop: 10,
    borderWidth: 2,
    borderColor: colors.primary + "50",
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
  settingRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#F2F2F7",
  },
  rowLast: {
    borderBottomWidth: 0,
  },
  langIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },
  langTextContainer: {
    flex: 1,
  },
  langLabel: {
    fontSize: 16,
    fontWeight: "500",
  },
  langValue: {
    fontSize: 15,
    color: "#8E8E93",
    marginRight: 6,
  },
  langChevron: {
    marginLeft: 2,
  },
});
