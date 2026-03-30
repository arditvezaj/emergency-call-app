import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
    FlatList,
    KeyboardAvoidingView,
    Modal,
    Platform,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

export default function EmergencyContactsModal({ visible, onClose }: any) {
  const [isAdding, setIsAdding] = useState(false);

  // Form State
  const [newName, setNewName] = useState("");
  const [newPhone, setNewPhone] = useState("");
  const [newRelation, setNewRelation] = useState("");

  // Mock data
  const [contacts, setContacts] = useState([
    {
      id: "1",
      name: "Jane Doe",
      relation: "Spouse",
      phone: "+1 (555) 987-6543",
    },
    {
      id: "2",
      name: "Robert Smith",
      relation: "Brother",
      phone: "+1 (555) 234-5678",
    },
  ]);

  const handleAddContact = () => {
    if (newName && newPhone) {
      const newContact = {
        id: Date.now().toString(),
        name: newName,
        phone: newPhone,
        relation: newRelation,
      };
      setContacts([newContact, ...contacts]);
      // Reset form
      setNewName("");
      setNewPhone("");
      setNewRelation("");
      setIsAdding(false);
    }
  };

  const renderContactCard = ({ item }: any) => (
    <View style={styles.card}>
      <View style={styles.contactHeader}>
        <View style={styles.avatarContainer}>
          <Text style={styles.avatarText}>{item.name.charAt(0)}</Text>
        </View>
        <View style={styles.infoContainer}>
          <Text style={styles.contactName}>{item.name}</Text>
          <Text style={styles.relationText}>{item.relation}</Text>
          <Text style={styles.phoneText}>{item.phone}</Text>
        </View>
        <TouchableOpacity style={styles.callButton}>
          <Ionicons name="call" size={20} color="#FFFFFF" />
        </TouchableOpacity>
      </View>
    </View>
  );

  const closeModalHandler = () => {
    setNewName("");
    setNewPhone("");
    setNewRelation("");
    onClose();
    setIsAdding(false);
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={closeModalHandler}
    >
      <SafeAreaView style={styles.modalContainer}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerTitleContainer}>
            <Ionicons name="people" size={20} color="#000" />
            <Text style={styles.headerTitle}>
              {isAdding ? "New Contact" : "Emergency Contacts"}
            </Text>
          </View>
          <TouchableOpacity
            onPress={() =>
              isAdding ? setIsAdding(false) : closeModalHandler()
            }
            style={styles.closeButton}
          >
            <Text style={styles.closeText}>{isAdding ? "Back" : "Close"}</Text>
          </TouchableOpacity>
        </View>

        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={{ flex: 1 }}
        >
          {!isAdding ? (
            <>
              {/* List View */}
              <TouchableOpacity
                style={styles.addContactBar}
                onPress={() => setIsAdding(true)}
              >
                <View style={styles.addIconContainer}>
                  <Ionicons name="add" size={24} color="#007AFF" />
                </View>
                <Text style={styles.addContactText}>Add New Contact</Text>
              </TouchableOpacity>

              <FlatList
                data={contacts}
                keyExtractor={(item) => item.id}
                renderItem={renderContactCard}
                contentContainerStyle={styles.listContent}
              />
            </>
          ) : (
            /* Add Contact Form View */
            <ScrollView contentContainerStyle={styles.formContainer}>
              <Text style={styles.sectionTitle}>Contact Details</Text>
              <View style={styles.inputCard}>
                <View style={styles.inputRow}>
                  <Ionicons
                    name="person-outline"
                    size={20}
                    color="#8E8E93"
                    style={styles.inputIcon}
                  />
                  <TextInput
                    style={styles.textInput}
                    placeholder="Full Name"
                    value={newName}
                    onChangeText={setNewName}
                  />
                </View>
                <View style={styles.inputRow}>
                  <Ionicons
                    name="call-outline"
                    size={20}
                    color="#8E8E93"
                    style={styles.inputIcon}
                  />
                  <TextInput
                    style={styles.textInput}
                    placeholder="Phone Number"
                    keyboardType="phone-pad"
                    value={newPhone}
                    onChangeText={setNewPhone}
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
                    style={styles.textInput}
                    placeholder="Relationship (e.g. Spouse, Doctor)"
                    value={newRelation}
                    onChangeText={setNewRelation}
                  />
                </View>
              </View>

              <TouchableOpacity
                style={[
                  styles.saveButton,
                  (!newName || !newPhone) && styles.saveButtonDisabled,
                ]}
                onPress={handleAddContact}
                disabled={!newName || !newPhone}
              >
                <Text style={styles.saveButtonText}>Save Contact</Text>
              </TouchableOpacity>
            </ScrollView>
          )}
        </KeyboardAvoidingView>
      </SafeAreaView>
    </Modal>
  );
}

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
  closeButton: {
    padding: 8,
  },
  closeText: {
    fontSize: 17,
    fontWeight: "600",
    color: "#007AFF",
  },
  // List Styles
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
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    elevation: 2,
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    shadowColor: "#000",
  },
  contactHeader: { flexDirection: "row", alignItems: "center" },
  avatarContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#F2F2F7",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  avatarText: { fontWeight: "700", color: "#8E8E93" },
  infoContainer: { flex: 1 },
  contactName: { fontSize: 16, fontWeight: "700", color: "#1C1C1E" },
  relationText: { fontSize: 13, color: "#8E8E93" },
  phoneText: { fontSize: 13, color: "#007AFF", marginTop: 2 },
  callButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#34C759",
    justifyContent: "center",
    alignItems: "center",
  },

  // Form Styles
  formContainer: { paddingHorizontal: 20, paddingVertical: 40 },
  sectionTitle: {
    fontSize: 13,
    fontWeight: "600",
    color: "#8E8E93",
    marginBottom: 10,
    textTransform: "uppercase",
  },
  inputCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    paddingHorizontal: 16,
    elevation: 2,
    shadowOpacity: 0.05,
  },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#F2F2F7",
    height: 60,
    width: "100%",
  },
  inputIcon: { marginRight: 12 },
  textInput: { flex: 1, fontSize: 16, color: "#1C1C1E" },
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
