import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import React from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const mockReports = [
  {
    id: "1",
    type: "Car Crash",
    date: "Today, 14:30",
    location: "123 Main St, Springfield",
    status: "Active",
    icon: "car-emergency",
    color: "#FF9500", // Orange
  },
  {
    id: "2",
    type: "Medical",
    date: "Oct 12, 2023 - 09:15",
    location: "45 Elm St, Springfield",
    status: "Resolved",
    icon: "medical-bag",
    color: "#FF3B30", // Red
  },
  {
    id: "3",
    type: "Rescue",
    date: "Sep 04, 2023 - 18:45",
    location: "State Park Trail 4",
    status: "Resolved",
    icon: "lifebuoy",
    color: "#34C759", // Green
  },
  {
    id: "4",
    type: "Fire",
    date: "Jul 22, 2023 - 02:10",
    location: "890 Oak Ave, Springfield",
    status: "Resolved",
    icon: "fire",
    color: "#FF453A", // Red
  },
];

const ReportsList = () => {
  const renderReportCard = ({ item }: any) => {
    const isActive = item.status === "Active";

    return (
      <TouchableOpacity style={styles.card} activeOpacity={0.7}>
        <View
          style={[styles.iconContainer, { backgroundColor: `${item.color}15` }]}
        >
          <MaterialCommunityIcons
            name={item.icon}
            size={28}
            color={item.color}
          />
        </View>

        <View style={styles.detailsContainer}>
          <Text style={styles.reportType}>{item.type}</Text>
          <Text style={styles.reportDate}>{item.date}</Text>
          <View style={styles.locationRow}>
            <Ionicons name="location-outline" size={14} color="#8E8E93" />
            <Text style={styles.reportLocation} numberOfLines={1}>
              {item.location}
            </Text>
          </View>
        </View>

        <View style={styles.statusContainer}>
          <View
            style={[
              styles.statusBadge,
              isActive ? styles.badgeActive : styles.badgeResolved,
            ]}
          >
            <Text
              style={[
                styles.statusText,
                isActive ? styles.statusTextActive : styles.statusTextResolved,
              ]}
            >
              {item.status}
            </Text>
          </View>
          <Ionicons
            name="chevron-forward"
            size={20}
            color="#C7C7CC"
            style={{ marginTop: 8 }}
          />
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>My Reports</Text>
      </View>

      <FlatList
        data={mockReports}
        keyExtractor={(item) => item.id}
        renderItem={renderReportCard}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="document-text-outline" size={60} color="#C7C7CC" />
            <Text style={styles.emptyText}>No reports found.</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
};

export default ReportsList;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F9FA",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 10,
    marginBottom: 20,
  },
  backButton: {
    padding: 5,
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    color: "#1C1C1E",
  },
  listContainer: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  card: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  iconContainer: {
    width: 52,
    height: 52,
    borderRadius: 26,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },
  detailsContainer: {
    flex: 1,
    justifyContent: "center",
  },
  reportType: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1C1C1E",
    marginBottom: 4,
  },
  reportDate: {
    fontSize: 13,
    color: "#8E8E93",
    marginBottom: 6,
  },
  locationRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  reportLocation: {
    fontSize: 13,
    color: "#8E8E93",
    marginLeft: 4,
    flexShrink: 1, // Ensures text truncates instead of pushing boundaries
  },
  statusContainer: {
    alignItems: "flex-end",
    justifyContent: "center",
    marginLeft: 10,
  },
  statusBadge: {
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 8,
  },
  badgeActive: {
    backgroundColor: "#FFEBEA", // Light Red
  },
  badgeResolved: {
    backgroundColor: "#E8F5E9", // Light Green
  },
  statusText: {
    fontSize: 12,
    fontWeight: "700",
  },
  statusTextActive: {
    color: "#FF3B30",
  },
  statusTextResolved: {
    color: "#34C759",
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
