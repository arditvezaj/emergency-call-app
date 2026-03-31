import { useTranslation } from "react-i18next";
import { StyleSheet, Text, View } from "react-native";

interface MedicalIDRowProps {
  label: string;
  value: string;
  isCritical?: boolean;
  isLast?: boolean;
}

const MedicalIDRow = ({
  label,
  value,
  isCritical,
  isLast,
}: MedicalIDRowProps) => {
  const { t } = useTranslation();

  return (
    <View style={[styles.dataRow, !isLast && styles.rowBorder]}>
      <Text style={styles.dataLabel}>{t(label)}</Text>
      <Text style={[styles.dataValue, isCritical && styles.criticalValue]}>
        {t(value)}
      </Text>
    </View>
  );
};

export default MedicalIDRow;

const styles = StyleSheet.create({
  dataRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 14,
  },
  rowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: "#F2F2F7",
  },
  dataLabel: {
    fontSize: 16,
    fontWeight: "500",
    color: "#1C1C1E",
    width: "35%",
  },
  dataValue: {
    fontSize: 16,
    color: "#8E8E93",
    flex: 1,
    textAlign: "right",
  },
  criticalValue: {
    color: "#FF3B30",
    fontWeight: "600",
  },
});
