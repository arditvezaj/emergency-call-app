import { colors } from "@/constants/colors";
import { useAppSelector } from "@/redux/hooks";
import { useTranslation } from "react-i18next";
import { ActivityIndicator, StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const LoadingSpinner = () => {
  const { themeColors } = useAppSelector((state) => state.theme);
  const { t } = useTranslation();
  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: themeColors.bgColor }]}
    >
      <ActivityIndicator
        size="large"
        color={themeColors.text}
        style={{ transform: [{ scale: 1.25 }] }}
      />
      <Text style={[styles.loadingText, { color: themeColors.text }]}>
        {t("Please wait")}...
      </Text>
    </SafeAreaView>
  );
};

export default LoadingSpinner;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: colors.bgColor,
  },
  loadingText: {
    fontSize: 16,
    marginTop: 20,
    color: colors.primary,
  },
});
