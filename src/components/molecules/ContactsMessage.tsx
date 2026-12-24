import ActionButton from "@/components/ui/ActionButton";
import type { Report } from "@/constants/types";
import { useGetContactsQuery } from "@/redux/services/contacts/api";
import { hasLocation, mapLink } from "@/utils/location";
import * as SMS from "expo-sms";
import { useTranslation } from "react-i18next";
import { Alert } from "react-native";

/** Opens a prepared text message; the user still has to send it. */
const ContactsMessage = ({ report }: { report: Report }) => {
  const { t } = useTranslation();
  const { data: contacts = [] } = useGetContactsQuery();

  if (contacts.length === 0) return null;

  const messageHandler = async () => {
    const message = [
      t("I reported an emergency: {{type}}.", { type: t(report.emergencyType) }),
      t(report.locationAddress),
      hasLocation(report) ? mapLink(report) : null,
    ]
      .filter(Boolean)
      .join("\n");

    try {
      if (!(await SMS.isAvailableAsync())) throw new Error("No SMS");
      await SMS.sendSMSAsync(
        contacts.map((contact) => contact.phoneNumber),
        message,
      );
    } catch {
      Alert.alert(
        t("This device cannot send text messages"),
        contacts.map((c) => `${c.name}: ${c.phoneNumber}`).join("\n"),
      );
    }
  };

  return (
    <ActionButton
      variant="secondary"
      icon="chatbubbles-outline"
      title={t("Text my emergency contacts")}
      onPress={messageHandler}
    />
  );
};

export default ContactsMessage;
