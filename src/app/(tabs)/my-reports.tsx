import Header from "@/components/atoms/Header";
import ReportCard from "@/components/molecules/ReportCard";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import ViewContainer from "@/components/ui/ViewContainer";
import { Report } from "@/constants/types";
import { useGetMyReportsQuery } from "@/redux/services/reports/api";
import { Ionicons } from "@expo/vector-icons";
import { useTranslation } from "react-i18next";
import { FlatList, StyleSheet, Text, View } from "react-native";

// const mockReports: Report[] = [
//   {
//     id: "1",
//     emergencyType: "Car Crash",
//     createdAt: "Today, 14:30",
//     locationAddress: "123 Main St, Springfield",
//     status: "Active",
//     details: "Details of the report",
//     latitude: 37.7749,
//     longitude: -122.4194,
//   },
//   {
//     id: "2",
//     emergencyType: "Medical",
//     createdAt: "Oct 12, 2023 - 09:15",
//     locationAddress: "45 Elm St, Springfield",
//     status: "Resolved",
//     details: "Details of the report",
//     latitude: 37.7749,
//     longitude: -122.4194,
//   },
//   {
//     id: "3",
//     emergencyType: "Rescue",
//     createdAt: "Sep 04, 2023 - 18:45",
//     locationAddress: "State Park Trail 4",
//     status: "Resolved",
//     details: "Details of the report",
//     latitude: 37.7749,
//     longitude: -122.4194,
//   },
//   {
//     id: "4",
//     emergencyType: "Fire",
//     createdAt: "Jul 22, 2023 - 02:10",
//     locationAddress: "890 Oak Ave, Springfield",
//     status: "Resolved",
//     details: "Details of the report",
//     latitude: 37.7749,
//     longitude: -122.4194,
//   },
// ];

const ReportsList = () => {
  const { t } = useTranslation();
  const { data: reports, isLoading } = useGetMyReportsQuery({});

  if (isLoading) return <LoadingSpinner />;

  const renderItem = ({ item }: { item: Report }) => <ReportCard item={item} />;

  const renderEmptyComponent = () => (
    <View style={styles.emptyContainer}>
      <Ionicons name="document-text-outline" size={60} color="#C7C7CC" />
      <Text style={styles.emptyText}>{t("No reports found.")}</Text>
    </View>
  );

  return (
    <ViewContainer tabScreen>
      <Header title="Reports" />

      <FlatList
        data={reports?.data || []}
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
