import { colors } from "@/constants/colors";
import { useAppSelector } from "@/redux/hooks";
import { useGetUnreadCountQuery } from "@/redux/services/notifications/api";
import { Ionicons } from "@expo/vector-icons";
import { useIsFocused } from "@react-navigation/native";
import { useRouter } from "expo-router";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

const NotificationBell = () => {
  const { t } = useTranslation();
  const router = useRouter();
  const isFocused = useIsFocused();
  const { themeColors } = useAppSelector((state) => state.theme);
  const {
    data: unread = 0,
    refetch,
    isUninitialized,
  } = useGetUnreadCountQuery(undefined, {
    pollingInterval: isFocused ? 30_000 : 0,
    skipPollingIfUnfocused: true,
    refetchOnFocus: true,
  });

  // The tab stays mounted, so coming back to it must ask again
  useEffect(() => {
    if (isFocused && !isUninitialized) void refetch();
  }, [isFocused, isUninitialized, refetch]);

  return (
    <TouchableOpacity
      accessibilityRole="button"
      accessibilityLabel={`${t("Notifications")}: ${unread}`}
      style={styles.button}
      onPress={() => router.push("/notifications")}
    >
      <Ionicons
        name="notifications-outline"
        size={26}
        color={themeColors.text}
      />
      {unread > 0 && (
        <View style={styles.badge}>
          <Text style={styles.count}>{unread > 9 ? "9+" : unread}</Text>
        </View>
      )}
    </TouchableOpacity>
  );
};

export default NotificationBell;

const styles = StyleSheet.create({
  button: { position: "absolute", top: 0, right: 16, padding: 8, zIndex: 1 },
  badge: {
    position: "absolute",
    top: 2,
    right: 2,
    minWidth: 18,
    height: 18,
    paddingHorizontal: 4,
    borderRadius: 9,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  count: { color: "#FFFFFF", fontSize: 11, fontWeight: "700" },
});
