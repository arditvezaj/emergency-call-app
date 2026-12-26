import { colors } from "@/constants/colors";
import { useAppSelector } from "@/redux/hooks";
import i18n, { saveLanguage } from "@/utils/i18n";
import { Ionicons } from "@expo/vector-icons";
import { useTranslation } from "react-i18next";
import {
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

interface ChangeLanguageProps {
  langModalVisible: boolean;
  setLangModalVisible: (visible: boolean) => void;
}

const LANGUAGES = [
  { code: "sq", label: "Albanian", flag: "🇦🇱" },
  { code: "en", label: "English", flag: "🇬🇧" },
  { code: "sr", label: "Serbian", flag: "Sr" },
];

const ChangeLanguage = ({
  langModalVisible,
  setLangModalVisible,
}: ChangeLanguageProps) => {
  const { t } = useTranslation();
  const { themeColors } = useAppSelector((state) => state.theme);

  const handleSelectLanguage = (code: string) => {
    void saveLanguage(code);
    setLangModalVisible(false);
  };

  return (
    <Modal
      visible={langModalVisible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={() => setLangModalVisible(false)}
    >
      <SafeAreaView
        style={[
          styles.modalContainer,
          { backgroundColor: themeColors.bgColor },
        ]}
      >
        <View
          style={[
            styles.header,
            {
              backgroundColor: themeColors.bgColor,
              borderBottomColor: themeColors.borderColor,
            },
          ]}
        >
          <Text style={[styles.headerTitle, { color: themeColors.text }]}>
            {t("Select Language")}
          </Text>
          <TouchableOpacity
            style={styles.closeButton}
            onPress={() => setLangModalVisible(false)}
          >
            <Text style={styles.closeText}>{t("Close")}</Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          <Text style={styles.sectionTitle}>{t("Available Languages")}</Text>

          <View style={[styles.card, { backgroundColor: themeColors.card }]}>
            {LANGUAGES.map((lang, index) => {
              const isSelected = lang.code === i18n.language;
              const isLast = index === LANGUAGES.length - 1;

              return (
                <TouchableOpacity
                  key={lang.code}
                  style={[styles.langOption, !isLast && styles.rowBorder]}
                  activeOpacity={0.7}
                  onPress={() => handleSelectLanguage(lang.code)}
                >
                  <View style={styles.flagWrapper}>
                    <Text style={styles.langFlag}>{lang.flag}</Text>
                  </View>

                  <Text
                    style={[
                      styles.langOptionLabel,
                      isSelected
                        ? styles.langOptionLabelActive
                        : { color: themeColors.text },
                    ]}
                  >
                    {t(lang.label)}
                  </Text>

                  {isSelected && (
                    <Ionicons
                      name="checkmark-circle"
                      size={22}
                      color={colors.primary}
                    />
                  )}
                </TouchableOpacity>
              );
            })}
          </View>

          <Text style={styles.footerNote}>
            {t("Changing the language will update the entire app interface.")}
          </Text>
        </ScrollView>
      </SafeAreaView>
    </Modal>
  );
};

export default ChangeLanguage;

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    backgroundColor: "#F8F9FA",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 18,
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomColor: "#E5E5EA",
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1C1C1E",
  },
  closeButton: {
    padding: 4,
  },
  closeText: {
    fontSize: 17,
    fontWeight: "600",
    color: colors.primary,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 40,
  },
  sectionTitle: {
    fontSize: 13,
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
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  langOption: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 18,
  },
  rowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: "#F2F2F7",
  },
  flagWrapper: {
    width: 32,
    marginRight: 12,
    alignItems: "center",
  },
  langFlag: {
    fontSize: 22,
  },
  langOptionLabel: {
    flex: 1,
    fontSize: 16,
    fontWeight: "500",
    color: "#1C1C1E",
  },
  langOptionLabelActive: {
    color: colors.primary,
    fontWeight: "700",
  },
  footerNote: {
    textAlign: "center",
    fontSize: 13,
    color: "#8E8E93",
    marginTop: 20,
    lineHeight: 18,
  },
});
