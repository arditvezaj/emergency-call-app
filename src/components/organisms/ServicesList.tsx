import { colors } from "@/constants/colors";
import { EMERGENCY_NUMBERS } from "@/constants/emergencyTypes";
import { useAppSelector } from "@/redux/hooks";
import { callNumber } from "@/utils/phone";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useTranslation } from "react-i18next";
import {
  Alert,
  Dimensions,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const { width } = Dimensions.get("window");

const NUMBERS = {
  Police: EMERGENCY_NUMBERS.POLICE,
  Ambulance: EMERGENCY_NUMBERS.AMBULANCE,
  Firefighters: EMERGENCY_NUMBERS.FIREFIGHTERS,
};

const ServicesList = () => {
  const { t } = useTranslation();
  const { themeColors } = useAppSelector((state) => state.theme);

  const handleCall = (serviceKey: keyof typeof NUMBERS) => {
    const number = NUMBERS[serviceKey];
    const service = t(serviceKey);
    Alert.alert(
      t(`Call ${serviceKey}`, { service }),
      t(`You are about to call ${serviceKey} ({{number}}). Proceed?`, {
        service,
        number,
      }),
      [
        { text: t("Cancel"), style: "cancel" },
        {
          text: t("Call"),
          style: "destructive",
          onPress: () => callNumber(number),
        },
      ],
    );
  };

  return (
    <View style={styles.servicesContainer}>
      <TouchableOpacity
        style={[styles.serviceCard, { backgroundColor: themeColors.card }]}
        activeOpacity={0.8}
        onPress={() => handleCall("Police")}
      >
        <View style={[styles.iconContainer, { backgroundColor: "#E8F1FF" }]}>
          <MaterialCommunityIcons
            name="police-badge"
            size={32}
            color="#007AFF"
          />
        </View>
        <Text style={[styles.serviceText, { color: themeColors.text }]}>
          {t("Police")}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.serviceCard, { backgroundColor: themeColors.card }]}
        activeOpacity={0.8}
        onPress={() => handleCall("Ambulance")}
      >
        <View style={[styles.iconContainer, { backgroundColor: "#FFEBEA" }]}>
          <MaterialCommunityIcons
            name="ambulance"
            size={32}
            color={colors.primary}
          />
        </View>
        <Text style={[styles.serviceText, { color: themeColors.text }]}>
          {t("Ambulance")}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.serviceCard, { backgroundColor: themeColors.card }]}
        activeOpacity={0.8}
        onPress={() => handleCall("Firefighters")}
      >
        <View style={[styles.iconContainer, { backgroundColor: "#FFF4E6" }]}>
          <MaterialCommunityIcons name="fire-truck" size={32} color="#FF9500" />
        </View>
        <Text style={[styles.serviceText, { color: themeColors.text }]}>
          {t("Firefighters")}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default ServicesList;

const styles = StyleSheet.create({
  servicesContainer: {
    flexDirection: "row",
    justifyContent: "space-evenly",
    width: "100%",
    paddingHorizontal: 15,
    marginBottom: 50,
  },
  serviceCard: {
    width: width * 0.28,
    paddingVertical: 20,
    borderRadius: 24,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  iconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  serviceText: {
    fontSize: 14,
    fontWeight: "600",
  },
});
