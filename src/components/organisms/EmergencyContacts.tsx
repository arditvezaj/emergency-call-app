import { useAppSelector } from "@/redux/hooks";
import {
  useDeleteContactMutation,
  useGetContactsQuery,
} from "@/redux/services/contacts/api";
import { getErrorMessage } from "@/utils/api-error";
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  KeyboardAvoidingView,
  Modal,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import ContactCard from "../atoms/ContactCard";
import AddContact from "../molecules/AddContact";

interface EmergencyContactsModalProps {
  visible: boolean;
  onClose: () => void;
}

const EmergencyContactsModal = ({
  visible,
  onClose,
}: EmergencyContactsModalProps) => {
  const [isAdding, setIsAdding] = useState(false);

  const { t } = useTranslation();
  const { themeColors } = useAppSelector((state) => state.theme);

  const { data: contacts, error, isLoading } = useGetContactsQuery();
  const [deleteContact] = useDeleteContactMutation();

  const handleDelete = (id: string) => {
    Alert.alert(t("Remove Contact"), t("Are you sure?"), [
      { text: t("Cancel"), style: "cancel" },
      {
        text: t("Remove"),
        style: "destructive",
        onPress: async () => {
          try {
            await deleteContact(id).unwrap();
          } catch (error) {
            Alert.alert(t("Could not remove contact."), getErrorMessage(error));
          }
        },
      },
    ]);
  };

  const closeModalHandler = () => {
    setIsAdding(false);
    onClose();
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={closeModalHandler}
    >
      <SafeAreaView
        style={[
          styles.modalContainer,
          { backgroundColor: themeColors.bgColor },
        ]}
      >
        <View
          style={[
            styles.header,
            {
              backgroundColor: themeColors.bgColor,
              borderBottomColor: themeColors.borderColor,
            },
          ]}
        >
          <View style={styles.headerTitleContainer}>
            <Ionicons name="people" size={20} color={themeColors.text} />
            <Text style={[styles.headerTitle, { color: themeColors.text }]}>
              {t(isAdding ? "New Contact" : "Emergency Contacts")}
            </Text>
          </View>
          <TouchableOpacity
            onPress={() =>
              isAdding ? setIsAdding(false) : closeModalHandler()
            }
            style={styles.closeButton}
          >
            <Text style={styles.closeText}>
              {t(isAdding ? "Back" : "Close")}
            </Text>
          </TouchableOpacity>
        </View>

        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={{ flex: 1 }}
        >
          {!isAdding ? (
            <>
              <TouchableOpacity
                style={[
                  styles.addContactBar,
                  { backgroundColor: themeColors.card },
                ]}
                onPress={() => setIsAdding(true)}
              >
                <View style={styles.addIconContainer}>
                  <Ionicons name="add" size={24} color="#007AFF" />
                </View>
                <Text style={styles.addContactText}>
                  {t("Add New Contact")}
                </Text>
              </TouchableOpacity>

              {isLoading ? (
                <ActivityIndicator
                  style={styles.loader}
                  size="large"
                  color="#007AFF"
                />
              ) : (
                <FlatList
                  data={contacts ?? []}
                  keyExtractor={(item) => item.id}
                  renderItem={({ item }) => (
                    <ContactCard
                      item={{
                        id: item.id,
                        name: item.name,
                        phone: item.phoneNumber,
                        relation: item.relationship ?? "",
                      }}
                      onDelete={handleDelete}
                    />
                  )}
                  contentContainerStyle={styles.listContent}
                  ListEmptyComponent={
                    <Text style={styles.emptyText}>
                      {error
                        ? getErrorMessage(error)
                        : t("No emergency contacts yet.")}
                    </Text>
                  }
                />
              )}
            </>
          ) : (
            <AddContact setIsAdding={setIsAdding} />
          )}
        </KeyboardAvoidingView>
      </SafeAreaView>
    </Modal>
  );
};

export default EmergencyContactsModal;

const styles = StyleSheet.create({
  modalContainer: { flex: 1, backgroundColor: "#F8F9FA" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: "#F8F9FA",
    borderBottomWidth: 1,
    borderBottomColor: "#E5E5EA",
  },
  headerTitleContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  headerTitle: {
    fontSize: 19,
    fontWeight: "700",
    marginLeft: 8,
  },
  closeButton: { padding: 8 },
  closeText: {
    fontSize: 17,
    fontWeight: "600",
    color: "#007AFF",
  },
  addContactBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    margin: 20,
    padding: 15,
    borderRadius: 16,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  addIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#E8F1FF",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  addContactText: { fontSize: 16, fontWeight: "600", color: "#007AFF" },
  listContent: { paddingHorizontal: 20 },
  loader: { marginTop: 40 },
  emptyText: {
    textAlign: "center",
    color: "#8E8E93",
    fontSize: 15,
    marginTop: 40,
  },
});
