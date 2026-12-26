import ControlledDateTimePicker from "@/components/form/ControlledDateTimePicker";
import ControlledInput from "@/components/form/ControlledInput";
import Header from "@/components/atoms/Header";
import FilesModal from "@/components/form/FilesModal";
import MultiSelectComponent from "@/components/form/MultiSelectDropdown";
import ActionButton from "@/components/ui/ActionButton";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import ViewContainer from "@/components/ui/ViewContainer";
import {
  allergyTypes,
  bloodTypes,
  conditionTypes,
} from "@/constants/emergencyTypes";
import { useAppSelector } from "@/redux/hooks";
import {
  useGetProfileQuery,
  useUpdateProfileMutation,
} from "@/redux/services/profile/api";
import { getErrorMessage } from "@/utils/api-error";
import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { FieldValues, useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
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

/** Undefined when empty. Many keyboards here type a comma: "70,5". */
const toNumber = (value: unknown) => {
  const text = String(value ?? "").trim().replace(",", ".");
  return text ? Number(text) : undefined;
};

const EditProfile = () => {
  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const [photoBase64, setPhotoBase64] = useState<string | null>(null);
  const [showFilesModal, setShowFilesModal] = useState(false);
  const [bloodType, setBloodType] = useState<string>("");
  const [allergies, setAllergies] = useState<string[]>([]);
  const [conditions, setConditions] = useState<string[]>([]);

  const router = useRouter();
  const { t } = useTranslation();
  const { themeColors } = useAppSelector((state) => state.theme);
  const {
    data: profile,
    error,
    isFetching,
    refetch,
  } = useGetProfileQuery({});
  const [updateProfile, { isLoading: isSaving }] = useUpdateProfileMutation();

  const { control, handleSubmit, reset } = useForm<FieldValues>({
    defaultValues: {
      fullName: "",
      phone: "",
      medications: "",
      dateOfBirth: null,
      weight: "",
      height: "",
    },
  });

  useEffect(() => {
    if (!profile) return;

    reset({
      fullName: profile.fullName ?? "",
      phone: profile.phoneNumber ?? "",
      medications: profile.medications ?? "",
      dateOfBirth: profile.dateOfBirth ? new Date(profile.dateOfBirth) : null,
      weight: profile.weight ? String(profile.weight) : "",
      height: profile.height ? String(profile.height) : "",
      photoUri: profile.photoUri,
    });

    setBloodType(profile.bloodType ?? "");
    setAllergies(profile.allergies ?? []);
    setConditions(profile.conditions ?? []);
    if (profile.photoUri) setPhotoUri(profile.photoUri);
  }, [profile, reset]);

  // An empty form must not be saved: it would erase the medical data
  if (!profile) {
    if (isFetching || !error) return <LoadingSpinner />;
    return (
      <ViewContainer>
        <Header title="Edit Profile" backButton />
        <View style={styles.scrollContent}>
          <Text style={[styles.errorText, { color: themeColors.text }]}>
            {getErrorMessage(error)}
          </Text>
          <ActionButton
            icon="refresh"
            title={t("Try again")}
            onPress={refetch}
          />
        </View>
      </ViewContainer>
    );
  }

  const fullName: string = profile?.fullName ?? "";
  const nameParts = fullName.trim().split(" ");
  const initials =
    (
      (nameParts[0]?.charAt(0) ?? "") + (nameParts[1]?.charAt(0) ?? "")
    ).toUpperCase() || "?";

  const handleSelectImage = async (fromGallery: boolean) => {
    setShowFilesModal(false);

    const permission = fromGallery
      ? await ImagePicker.requestMediaLibraryPermissionsAsync()
      : await ImagePicker.requestCameraPermissionsAsync();

    if (!permission.granted) {
      Alert.alert(
        t("Permission denied"),
        t("Access is required to select a photo."),
      );
      return;
    }

    const result = fromGallery
      ? await ImagePicker.launchImageLibraryAsync({
          mediaTypes: ["images"],
          allowsEditing: true,
          aspect: [1, 1],
          quality: 0.8,
          base64: true,
        })
      : await ImagePicker.launchCameraAsync({
          allowsEditing: true,
          aspect: [1, 1],
          quality: 0.8,
          base64: true,
        });

    if (!result.canceled && result.assets[0]) {
      setPhotoUri(result.assets[0].uri);
      setPhotoBase64(result.assets[0].base64 ?? null);
    }
  };

  const onSubmit = async (data: FieldValues) => {
    const { fullName, dateOfBirth, ...rest } = data;
    const weight = toNumber(data.weight);
    const height = toNumber(data.height);
    if (Number.isNaN(weight) || Number.isNaN(height)) {
      Alert.alert(
        t("Update Failed"),
        t("Enter weight and height as numbers."),
      );
      return;
    }

    try {
      await updateProfile({
        ...rest,
        name: fullName,
        weight,
        height,
        dateOfBirth:
          dateOfBirth instanceof Date
            ? dateOfBirth.toISOString()
            : (dateOfBirth ?? undefined),
        bloodType,
        allergies,
        conditions,
        ...(photoBase64
          ? { photoUri: `data:image/jpeg;base64,${photoBase64}` }
          : {}),
      }).unwrap();

      Alert.alert(
        t("Profile Updated"),
        t("Your emergency medical ID has been securely saved."),
      );
      router.back();
    } catch (error) {
      Alert.alert(t("Update Failed"), getErrorMessage(error));
    }
  };

  return (
    <ViewContainer>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.headerButton}
            onPress={() => router.back()}
          >
            <Ionicons name="chevron-back" size={28} color={themeColors.text} />
          </TouchableOpacity>
          <Text style={[styles.title, { color: themeColors.text }]}>
            {t("Edit Profile")}
          </Text>
          <TouchableOpacity
            style={styles.headerButton}
            onPress={handleSubmit(onSubmit)}
            disabled={isSaving}
          >
            <Text
              style={[styles.saveText, isSaving && styles.saveTextDisabled]}
            >
              {isSaving ? t("Saving…") : t("Save")}
            </Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          {/* Avatar */}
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
              <Text style={styles.changePhotoText}>{t("Change Photo")}</Text>
            </TouchableOpacity>
          </View>

          {/* Personal Information */}
          <Text style={styles.sectionTitle}>{t("Personal Information")}</Text>
          <View style={[styles.card, { backgroundColor: themeColors.card }]}>
            <ControlledInput
              control={control}
              name="fullName"
              label="Full Name"
              placeholder="Enter your name"
              autoCapitalize="words"
              returnKeyType="next"
            />
            <ControlledInput
              control={control}
              name="phone"
              label="Phone Number"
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
            <View style={styles.inputRow}>
              <View style={{ flex: 1 }}>
                <ControlledInput
                  control={control}
                  name="weight"
                  label="Weight (kg)"
                  placeholder="kg"
                  keyboardType="numeric"
                  returnKeyType="next"
                />
              </View>
              <View style={{ flex: 1 }}>
                <ControlledInput
                  control={control}
                  name="height"
                  label="Height (cm)"
                  placeholder="cm"
                  keyboardType="numeric"
                  returnKeyType="next"
                />
              </View>
            </View>
          </View>

          {/* Medical ID */}
          <Text style={styles.sectionTitle}>{t("Medical ID")}</Text>
          <View style={[styles.card, { backgroundColor: themeColors.card }]}>
            <MultiSelectComponent
              data={bloodTypes.map((type) => ({
                id: type.id,
                title: t(type.title),
              }))}
              value={bloodType}
              onChange={setBloodType}
              label="Blood type"
              placeholder="Select blood type"
              showSearch={false}
              multiple={false}
            />
            <MultiSelectComponent
              data={allergyTypes}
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
              data={conditionTypes}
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
    </ViewContainer>
  );
};

export default EditProfile;

const styles = StyleSheet.create({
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
  },
  saveText: {
    fontSize: 17,
    fontWeight: "600",
    color: "#007AFF",
  },
  saveTextDisabled: {
    opacity: 0.5,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  errorText: {
    marginVertical: 24,
    textAlign: "center",
    fontSize: 15,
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
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingBottom: 12,
    paddingTop: 16,
    marginBottom: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 40,
    width: "100%",
  },
});
