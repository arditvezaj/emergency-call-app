import ReportCard from "@/components/molecules/ReportCard";
import ViewContainer from "@/components/ui/ViewContainer";
import { useAppSelector } from "@/redux/hooks";
import { useGetReportsQuery } from "@/redux/services/reports/api";
import { Ionicons } from "@expo/vector-icons";
import { useTranslation } from "react-i18next";
import { FlatList, StyleSheet, Text, View } from "react-native";

interface Report {
  id: string;
  emergencyType: string;
  createdAt: string;
  latitude: number;
  longitude: number;
  locationAddress: string;
  status: string;
  details: string;
}

// const mockReports: Report[] = [
//   {
//     id: "1",
//     type: "Car Crash",
//     date: "Today, 14:30",
//     location: "123 Main St, Springfield",
//     status: "Active",
//     icon: "car-emergency",
//     color: "#FF9500",
//   },
//   {
//     id: "2",
//     type: "Medical",
//     date: "Oct 12, 2023 - 09:15",
//     location: "45 Elm St, Springfield",
//     status: "Resolved",
//     icon: "medical-bag",
//     color: colors.primary,
//   },
//   {
//     id: "3",
//     type: "Rescue",
//     date: "Sep 04, 2023 - 18:45",
//     location: "State Park Trail 4",
//     status: "Resolved",
//     icon: "lifebuoy",
//     color: "#34C759",
//   },
//   {
//     id: "4",
//     type: "Fire",
//     date: "Jul 22, 2023 - 02:10",
//     location: "890 Oak Ave, Springfield",
//     status: "Resolved",
//     icon: "fire",
//     color: "#FF453A",
//   },
// ];

const ReportsList = () => {
  const { t } = useTranslation();
  const { themeColors } = useAppSelector((state) => state.theme);
  const { data: reports, isLoading } = useGetReportsQuery({});

  if (isLoading) {
    return (
      <View>
        <Text>Loading...</Text>
      </View>
    );
  }
  const renderItem = ({ item }: { item: Report }) => <ReportCard item={item} />;

  return (
    <ViewContainer tabScreen>
      <View style={styles.header}>
        <Text style={[styles.title, { color: themeColors.text }]}>
          {t("My Reports")}
        </Text>
      </View>

      <FlatList
        data={reports.data || []}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="document-text-outline" size={60} color="#C7C7CC" />
            <Text style={styles.emptyText}>{t("No reports found.")}</Text>
          </View>
        }
      />
    </ViewContainer>
  );
};

export default ReportsList;

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
    paddingVertical: 25,
  },
  title: { fontSize: 20, fontWeight: "700", color: "#1C1C1E" },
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
