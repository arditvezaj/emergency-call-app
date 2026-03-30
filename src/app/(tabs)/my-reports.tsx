import ViewContainer from "@/components/atoms/ViewContainer";
import ReportCard from "@/components/molecules/ReportCard";
import { colors } from "@/constants/colors";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import React from "react";
import { useTranslation } from "react-i18next";
import { FlatList, StyleSheet, Text, View } from "react-native";

type MaterialIconName = React.ComponentProps<
  typeof MaterialCommunityIcons
>["name"];

interface Report {
  id: string;
  type: string;
  date: string;
  location: string;
  status: string;
  icon: MaterialIconName;
  color: string;
}

const mockReports: Report[] = [
  {
    id: "1",
    type: "Car Crash",
    date: "Today, 14:30",
    location: "123 Main St, Springfield",
    status: "Active",
    icon: "car-emergency",
    color: "#FF9500",
  },
  {
    id: "2",
    type: "Medical",
    date: "Oct 12, 2023 - 09:15",
    location: "45 Elm St, Springfield",
    status: "Resolved",
    icon: "medical-bag",
    color: colors.primary,
  },
  {
    id: "3",
    type: "Rescue",
    date: "Sep 04, 2023 - 18:45",
    location: "State Park Trail 4",
    status: "Resolved",
    icon: "lifebuoy",
    color: "#34C759",
  },
  {
    id: "4",
    type: "Fire",
    date: "Jul 22, 2023 - 02:10",
    location: "890 Oak Ave, Springfield",
    status: "Resolved",
    icon: "fire",
    color: "#FF453A",
  },
];

const ReportsList = () => {
  const { t } = useTranslation();
  const renderItem = ({ item }: { item: Report }) => <ReportCard item={item} />;

  return (
    <ViewContainer>
      <Text style={styles.title}>{t("My Reports")}</Text>

      <FlatList
        data={mockReports}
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
  title: {
    marginTop: 10,
    marginBottom: 25,
    textAlign: "center",
    fontSize: 20,
    fontWeight: "700",
    color: "#1C1C1E",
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
