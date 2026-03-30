import ControlledDateTimePicker from "@/components/form/ControlledDateTimePicker";
import ControlledInput from "@/components/form/ControlledInput";
import FilesModal from "@/components/form/FilesModal";
import MultiSelectComponent from "@/components/form/MultiSelectDropdown";
import { colors } from "@/constants/colors";
import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import {
  Alert,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const BLOOD_TYPES = [
  { id: "O+", title: "O+" },
  { id: "O-", title: "O-" },
  { id: "A+", title: "A+" },
  { id: "A-", title: "A-" },
  { id: "B+", title: "B+" },
  { id: "B-", title: "B-" },
  { id: "AB+", title: "AB+" },
  { id: "AB-", title: "AB-" },
  { id: "Unknown", title: "Unknown" },
];

const ALLERGY_OPTIONS = [
  { id: "Penicillin", title: "Penicillin" },
  { id: "Aspirin", title: "Aspirin" },
  { id: "Latex", title: "Latex" },
  { id: "Nuts", title: "Nuts" },
  { id: "Shellfish", title: "Shellfish" },
  { id: "Dairy", title: "Dairy" },
  { id: "Eggs", title: "Eggs" },
  { id: "Soy", title: "Soy" },
  { id: "Wheat", title: "Wheat" },
  { id: "Pollen", title: "Pollen" },
  { id: "Bee Stings", title: "Bee Stings" },
  { id: "None", title: "None" },
];

const CONDITION_OPTIONS = [
  { id: "Asthma", title: "Asthma" },
  { id: "Diabetes", title: "Diabetes" },
  { id: "Heart Disease", title: "Heart Disease" },
  { id: "Epilepsy", title: "Epilepsy" },
  { id: "Hypertension", title: "Hypertension" },
  { id: "Celiac Disease", title: "Celiac Disease" },
  { id: "Arthritis", title: "Arthritis" },
  { id: "Thyroid Disorder", title: "Thyroid Disorder" },
  { id: "None", title: "None" },
];

const EditProfile = () => {
  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const [showFilesModal, setShowFilesModal] = useState(false);
  const [bloodType, setBloodType] = useState<string>("O+");
  const [allergies, setAllergies] = useState<string[]>(["Penicillin"]);
  const [conditions, setConditions] = useState<string[]>(["Asthma"]);
  const router = useRouter();

  const { control, handleSubmit } = useForm<any>({
    defaultValues: {
      name: "John Doe",
      phone: "+1 (555) 123-4567",
      medications: "None",
      dateOfBirth: null,
    },
  });

  const handleSelectImage = async (fromGallery: boolean) => {
    setShowFilesModal(false);

    const permission = fromGallery
      ? await ImagePicker.requestMediaLibraryPermissionsAsync()
      : await ImagePicker.requestCameraPermissionsAsync();

    if (!permission.granted) {
      Alert.alert("Permission denied", "Access is required to select a photo.");
      return;
    }

    const result = fromGallery
      ? await ImagePicker.launchImageLibraryAsync({
          mediaTypes: ["images"],
          allowsEditing: true,
          aspect: [1, 1],
          quality: 0.8,
        })
      : await ImagePicker.launchCameraAsync({
          allowsEditing: true,
          aspect: [1, 1],
          quality: 0.8,
        });

    if (!result.canceled && result.assets[0]) {
      setPhotoUri(result.assets[0].uri);
    }
  };

  const onSubmit = (data: any) => {
    const profile = { ...data, bloodType, allergies, conditions, photoUri };
    console.log("Saved profile:", profile);
    Alert.alert(
      "Profile Updated",
      "Your emergency medical ID has been securely saved.",
    );
  };

  const backHandler = () => router.back();

  const initials = `${control._defaultValues.firstName?.charAt(0) ?? "J"}${control._defaultValues.lastName?.charAt(0) ?? "D"}`;

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.headerButton} onPress={backHandler}>
            <Ionicons name="chevron-back" size={28} color="#1C1C1E" />
          </TouchableOpacity>
          <Text style={styles.title}>Edit Profile</Text>
          <TouchableOpacity
            style={styles.headerButton}
            onPress={handleSubmit(onSubmit)}
          >
            <Text style={styles.saveText}>Save</Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Avatar Editor */}
          <View style={styles.avatarSection}>
            <TouchableOpacity
              style={styles.profileAvatar}
              activeOpacity={0.8}
              onPress={() => setShowFilesModal(true)}
            >
              {photoUri ? (
                <Image source={{ uri: photoUri }} style={styles.avatarImage} />
              ) : (
                <Text style={styles.profileInitials}>{initials}</Text>
              )}
              <View style={styles.cameraButton}>
                <Ionicons name="camera" size={16} color="#FFFFFF" />
              </View>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setShowFilesModal(true)}>
              <Text style={styles.changePhotoText}>Change Photo</Text>
            </TouchableOpacity>
          </View>

          {/* Personal Info Card */}
          <Text style={styles.sectionTitle}>Personal Information</Text>
          <View style={styles.card}>
            <ControlledInput
              control={control}
              name="name"
              label="Name"
              placeholder="Enter your name"
              autoCapitalize="words"
              returnKeyType="next"
            />
            <ControlledInput
              control={control}
              name="phone"
              label="Phone"
              placeholder="Emergency contact number"
              keyboardType="phone-pad"
              textContentType="telephoneNumber"
              returnKeyType="next"
            />
            <ControlledDateTimePicker
              control={control}
              name="dateOfBirth"
              label="Date of Birth"
            />
          </View>

          {/* Medical Info Card */}
          <Text style={styles.sectionTitle}>
            Medical ID (Shared with responders)
          </Text>
          <View style={styles.card}>
            <MultiSelectComponent
              data={BLOOD_TYPES}
              value={bloodType}
              onChange={setBloodType}
              label="Blood Type"
              placeholder="Select blood type"
              showSearch={false}
              multiple={false}
            />
            <MultiSelectComponent
              data={ALLERGY_OPTIONS}
              value={allergies}
              onChange={setAllergies}
              label="Allergies"
              placeholder="Select allergies"
              searchPlaceholder="Search allergies"
              multiple={true}
            />
            <ControlledInput
              control={control}
              name="medications"
              label="Medications"
              placeholder="Current medications"
              returnKeyType="next"
            />
            <MultiSelectComponent
              data={CONDITION_OPTIONS}
              value={conditions}
              onChange={setConditions}
              label="Conditions"
              placeholder="Select conditions"
              searchPlaceholder="Search conditions"
              multiple={true}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      <FilesModal
        showModal={showFilesModal}
        toggleModal={() => setShowFilesModal(false)}
        title="Change Photo"
        selectImage={handleSelectImage}
      />
    </SafeAreaView>
  );
};

export default EditProfile;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F9FA",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    marginTop: 10,
    marginBottom: 10,
  },
  headerButton: {
    padding: 8,
    minWidth: 60,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    color: "#1C1C1E",
  },
  saveText: {
    fontSize: 17,
    fontWeight: "600",
    color: colors.primary,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  avatarSection: {
    alignItems: "center",
    marginVertical: 20,
  },
  profileAvatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#007AFF",
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },
  avatarImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
  },
  profileInitials: {
    color: "#FFFFFF",
    fontSize: 28,
    fontWeight: "700",
  },
  cameraButton: {
    position: "absolute",
    bottom: 0,
    right: -4,
    backgroundColor: "#1C1C1E",
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 3,
    borderColor: "#F8F9FA",
  },
  changePhotoText: {
    marginTop: 12,
    fontSize: 15,
    color: "#007AFF",
    fontWeight: "500",
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#8E8E93",
    marginBottom: 8,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginBottom: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
});
