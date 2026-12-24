import { useAppSelector } from "@/redux/hooks";
import { useCreateContactMutation } from "@/redux/services/contacts/api";
import { getErrorMessage } from "@/utils/api-error";
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  ActivityIndicator,
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

interface AddContactProps {
  setIsAdding: React.Dispatch<React.SetStateAction<boolean>>;
}

const AddContact = ({ setIsAdding }: AddContactProps) => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [relation, setRelation] = useState("");

  const { t } = useTranslation();
  const { themeColors } = useAppSelector((state) => state.theme);

  const [createContact, { isLoading }] = useCreateContactMutation();

  const handleSave = async () => {
    if (!name.trim() || !phone.trim()) return;

    try {
      await createContact({
        name: name.trim(),
        phoneNumber: phone.trim(),
        relationship: relation.trim() || undefined,
      }).unwrap();

      setIsAdding(false);
    } catch (error) {
      Alert.alert(t("Contact not saved"), getErrorMessage(error));
    }
  };

  const isValid = name.trim().length > 0 && phone.trim().length > 0;

  return (
    <ScrollView
      contentContainerStyle={styles.formContainer}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.sectionTitle}>{t("Contact Details")}</Text>

      <View style={[styles.inputCard, { backgroundColor: themeColors.card }]}>
        <View
          style={[
            styles.inputRow,
            { borderBottomColor: themeColors.borderColor },
          ]}
        >
          <Ionicons
            name="person-outline"
            size={20}
            color="#8E8E93"
            style={styles.inputIcon}
          />
          <TextInput
            style={[styles.textInput, { color: themeColors.text }]}
            placeholder={t("Full Name")}
            placeholderTextColor="#8E8E93"
            value={name}
            onChangeText={setName}
            editable={!isLoading}
          />
        </View>

        <View
          style={[
            styles.inputRow,
            { borderBottomColor: themeColors.borderColor },
          ]}
        >
          <Ionicons
            name="call-outline"
            size={20}
            color="#8E8E93"
            style={styles.inputIcon}
          />
          <TextInput
            style={[styles.textInput, { color: themeColors.text }]}
            placeholderTextColor="#8E8E93"
            placeholder={t("Phone Number")}
            keyboardType="phone-pad"
            value={phone}
            onChangeText={setPhone}
            editable={!isLoading}
          />
        </View>

        <View style={[styles.inputRow, { borderBottomWidth: 0 }]}>
          <Ionicons
            name="heart-outline"
            size={20}
            color="#8E8E93"
            style={styles.inputIcon}
          />
          <TextInput
            style={[styles.textInput, { color: themeColors.text }]}
            placeholder={t("Relationship (e.g. Spouse, Doctor)")}
            placeholderTextColor="#8E8E93"
            value={relation}
            onChangeText={setRelation}
            editable={!isLoading}
          />
        </View>
      </View>

      <TouchableOpacity
        style={[
          styles.saveButton,
          (!isValid || isLoading) && styles.saveButtonDisabled,
        ]}
        onPress={handleSave}
        disabled={!isValid || isLoading}
      >
        {isLoading ? (
          <ActivityIndicator color="#FFFFFF" />
        ) : (
          <Text style={styles.saveButtonText}>{t("Save Contact")}</Text>
        )}
      </TouchableOpacity>
    </ScrollView>
  );
};

export default AddContact;

const styles = StyleSheet.create({
  formContainer: { paddingHorizontal: 20, paddingVertical: 40 },
  sectionTitle: {
    fontSize: 13,
    fontWeight: "600",
    color: "#8E8E93",
    marginBottom: 10,
    textTransform: "uppercase",
  },
  inputCard: {
    borderRadius: 16,
    paddingHorizontal: 16,
    elevation: 2,
    shadowOpacity: 0.05,
  },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: 1,
    height: 60,
    width: "100%",
  },
  inputIcon: { marginRight: 12 },
  textInput: { flex: 1, fontSize: 16 },
  saveButton: {
    backgroundColor: "#007AFF",
    paddingVertical: 15,
    borderRadius: 16,
    alignItems: "center",
    marginTop: 30,
    shadowColor: "#007AFF",
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 2,
    shadowOffset: { width: 0, height: 2 },
  },
  saveButtonDisabled: { backgroundColor: "#B0D0FF" },
  saveButtonText: { color: "#FFFFFF", fontSize: 16, fontWeight: "700" },
});
