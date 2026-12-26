import Header from "@/components/atoms/Header";
import PendingReportBanner from "@/components/molecules/PendingReportBanner";
import ReportCard from "@/components/molecules/ReportCard";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import ViewContainer from "@/components/ui/ViewContainer";
import { Report } from "@/constants/types";
import { useGetMyReportsQuery } from "@/redux/services/reports/api";
import { getErrorMessage } from "@/utils/api-error";
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { FlatList, StyleSheet, Text, View } from "react-native";

const ReportsList = () => {
  const { t } = useTranslation();
  const {
    data: reports,
    error,
    isLoading,
    refetch,
  } = useGetMyReportsQuery(undefined, {
    refetchOnMountOrArgChange: true,
    refetchOnFocus: true,
    refetchOnReconnect: true,
  });
  const [refreshing, setRefreshing] = useState(false);

  const refreshHandler = async () => {
    setRefreshing(true);
    await refetch();
    setRefreshing(false);
  };

  if (isLoading) return <LoadingSpinner />;

  const renderItem = ({ item }: { item: Report }) => <ReportCard item={item} />;

  const renderEmptyComponent = () => (
    <View style={styles.emptyContainer}>
      <Ionicons name="document-text-outline" size={60} color="#C7C7CC" />
      <Text style={styles.emptyText}>
        {error ? t("Pull down to try again.") : t("No reports found.")}
      </Text>
    </View>
  );

  return (
    <ViewContainer tabScreen>
      <Header title="Reports" />

      <PendingReportBanner />
      {!!error && <Text style={styles.error}>{getErrorMessage(error)}</Text>}

      <FlatList
        refreshing={refreshing}
        onRefresh={refreshHandler}
        data={reports ?? []}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={renderEmptyComponent}
      />
    </ViewContainer>
  );
};

export default ReportsList;

const styles = StyleSheet.create({
  error: {
    marginHorizontal: 20,
    marginBottom: 12,
    fontSize: 14,
    fontWeight: "600",
    color: "#FF9500",
    textAlign: "center",
  },
  listContainer: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  emptyContainer: {
    alignItems: "center",
    justifyContent: "center",
    marginTop: 100,
  },
  emptyText: {
    marginTop: 16,
    fontSize: 16,
    color: "#8E8E93",
    fontWeight: "500",
  },
});
