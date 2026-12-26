import Header from "@/components/atoms/Header";
import ActionButton from "@/components/ui/ActionButton";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import ViewContainer from "@/components/ui/ViewContainer";
import type { AppNotification } from "@/constants/types";
import { useAppSelector } from "@/redux/hooks";
import {
  useGetNotificationsQuery,
  useMarkAllReadMutation,
  useMarkReadMutation,
} from "@/redux/services/notifications/api";
import { getErrorMessage } from "@/utils/api-error";
import { formatDate, formatHour } from "@/utils/date-utils";
import { useRouter } from "expo-router";
import type { TFunction } from "i18next";
import { useTranslation } from "react-i18next";
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

/** The API writes these texts in English; notes from a center stay as they are. */
const localize = (text: string, t: TFunction) => {
  const title = /^Your (.+) report is now (.+)$/.exec(text);
  if (title) {
    return t("Your report ({{type}}): {{status}}", {
      type: t(title[1]),
      status: t(title[2]),
    });
  }
  const message = /^New message about your (.+) report$/.exec(text);
  if (message) {
    return t("New message about your report ({{type}})", {
      type: t(message[1]),
    });
  }
  const change = /^Status changed to (.+)$/.exec(text);
  return change
    ? t("New status: {{status}}", { status: t(change[1]) })
    : text;
};

const Notifications = () => {
  const { t } = useTranslation();
  const router = useRouter();
  const { themeColors } = useAppSelector((state) => state.theme);
  const { data, error, isLoading, isFetching, refetch } =
    useGetNotificationsQuery(undefined, { refetchOnMountOrArgChange: true });
  const [markRead] = useMarkReadMutation();
  const [markAllRead, { isLoading: isMarking }] = useMarkAllReadMutation();

  if (isLoading) return <LoadingSpinner />;

  const openHandler = (item: AppNotification) => {
    if (!item.is_read) void markRead(item.id);
    if (item.report_id) {
      router.push({
        pathname: "/report/[id]",
        params: { id: item.report_id },
      });
    }
  };

  return (
    <ViewContainer>
      <Header title="Notifications" backButton />
      <FlatList
        data={data ?? []}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        refreshing={isFetching}
        onRefresh={refetch}
        ListHeaderComponent={
          <>
            {!!error && (
              <Text style={styles.empty}>{getErrorMessage(error)}</Text>
            )}
            {data?.some((item) => !item.is_read) && (
              <ActionButton
                variant="secondary"
                title={t("Mark all as read")}
                loading={isMarking}
                onPress={() => markAllRead()}
              />
            )}
          </>
        }
        ListEmptyComponent={
          error ? null : (
            <Text style={styles.empty}>
              {t("No notifications yet. Updates to your reports show up here.")}
            </Text>
          )
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[styles.card, { backgroundColor: themeColors.card }]}
            activeOpacity={0.8}
            onPress={() => openHandler(item)}
          >
            <View style={styles.texts}>
              <Text
                style={[
                  styles.title,
                  { color: themeColors.text },
                  !item.is_read && styles.unread,
                ]}
              >
                {localize(item.title, t)}
              </Text>
              <Text style={styles.text}>{localize(item.message, t)}</Text>
              <Text style={styles.text}>
                {formatDate(item.createdAt)} - {formatHour(item.createdAt)}
              </Text>
            </View>
            {!item.is_read && <View style={styles.dot} />}
          </TouchableOpacity>
        )}
      />
    </ViewContainer>
  );
};

export default Notifications;

const styles = StyleSheet.create({
  list: { paddingHorizontal: 20, paddingBottom: 40, gap: 12 },
  card: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderRadius: 16,
    gap: 12,
  },
  texts: { flex: 1, gap: 4 },
  title: { fontSize: 15, fontWeight: "500" },
  unread: { fontWeight: "800" },
  text: { fontSize: 13, color: "#8E8E93", lineHeight: 18 },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#007AFF",
  },
  empty: {
    marginVertical: 40,
    textAlign: "center",
    fontSize: 15,
    color: "#8E8E93",
  },
});
