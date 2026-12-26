import { EMERGENCY_NUMBERS } from "@/constants/emergencyTypes";
import i18n from "@/utils/i18n";
import { Alert, Linking, Platform } from "react-native";

export const callNumber = async (number: string) => {
  const dialable = number.replace(/[^\d+*#]/g, "");
  try {
    await Linking.openURL(`tel:${dialable}`);
  } catch {
    // Tablets and some devices cannot call: show the number instead
    Alert.alert(
      i18n.t("Could not start the call"),
      i18n.t("Dial {{number}} on any phone.", { number }),
    );
  }
};

/** Lets the user pick which emergency service to call. */
export const chooseEmergencyCall = () => {
  Alert.alert(
    i18n.t("Who do you want to call?"),
    undefined,
    [
      {
        text: `${i18n.t("Police")} (${EMERGENCY_NUMBERS.POLICE})`,
        onPress: () => callNumber(EMERGENCY_NUMBERS.POLICE),
      },
      {
        text: `${i18n.t("Ambulance")} (${EMERGENCY_NUMBERS.AMBULANCE})`,
        onPress: () => callNumber(EMERGENCY_NUMBERS.AMBULANCE),
      },
      {
        text: `${i18n.t("Firefighters")} (${EMERGENCY_NUMBERS.FIREFIGHTERS})`,
        onPress: () => callNumber(EMERGENCY_NUMBERS.FIREFIGHTERS),
      },
      // Android shows three buttons at most; there, tapping outside cancels
      ...(Platform.OS === "ios"
        ? [{ text: i18n.t("Cancel"), style: "cancel" as const }]
        : []),
    ],
    { cancelable: true },
  );
};
