import ControlledDateTimePicker from "@/components/form/ControlledDateTimePicker";
import ControlledInput from "@/components/form/ControlledInput";
import { useRegisterMutation } from "@/redux/services/auth/api";
import { getErrorMessage } from "@/utils/api-error";
import { chooseEmergencyCall } from "@/utils/phone";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { FieldValues, useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

type RegisterFormData = {
  fullName: string;
  email: string;
  phoneNumber: string;
  dateOfBirth: Date;
  password: string;
  confirmPassword: string;
};

const Register = () => {
  const router = useRouter();
  const { t } = useTranslation();
  const [register, { isLoading }] = useRegisterMutation();

  const { control, handleSubmit, watch } = useForm<FieldValues>({
    defaultValues: {
      fullName: "",
      email: "",
      phoneNumber: "",
      dateOfBirth: undefined,
      password: "",
      confirmPassword: "",
    },
  });

  const passwordValue = watch("password");

  const onSubmit = async (raw: FieldValues) => {
    const data = raw as RegisterFormData;
    try {
      await register({
        fullName: data.fullName,
        email: data.email,
        phoneNumber: data.phoneNumber,
        dateOfBirth: data.dateOfBirth
          ? data.dateOfBirth.toISOString()
          : undefined,
        password: data.password,
      }).unwrap();

      Alert.alert(
        t("Account Created"),
        t("Your profile has been saved. Please log in."),
        [{ text: "OK", onPress: () => router.replace("/login") }],
      );
    } catch (error) {
      Alert.alert(t("Sign Up Failed"), getErrorMessage(error));
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.headerContainer}>
          <Ionicons name="shield-checkmark" size={60} color="#1D3557" />
          <Text style={styles.title}>{t("Create Account")}</Text>
          <Text style={styles.subtitle}>{t("Help responders know who you are.")}</Text>
        </View>

        <View style={styles.formContainer}>
          <ControlledInput
            control={control}
            name="fullName"
            label="Full Name"
            placeholder="John Doe"
            autoCapitalize="words"
            autoComplete="name"
            textContentType="name"
            returnKeyType="next"
            rules={{ required: "Full name is required" }}
          />

          <ControlledInput
            control={control}
            name="email"
            label="Email Address"
            placeholder="you@example.com"
            keyboardType="email-address"
            autoCapitalize="none"
            autoComplete="email"
            textContentType="emailAddress"
            returnKeyType="next"
            rules={{
              required: "Email is required",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Enter a valid email address",
              },
            }}
          />

          <ControlledInput
            control={control}
            name="phoneNumber"
            label="Phone Number"
            placeholder="+1 555 000 0000"
            keyboardType="phone-pad"
            autoComplete="tel"
            textContentType="telephoneNumber"
            returnKeyType="next"
            rules={{
              required: "Phone number is required",
              minLength: { value: 6, message: "Enter a valid phone number" },
            }}
          />

          <ControlledDateTimePicker
            control={control}
            name="dateOfBirth"
            label="Date of Birth"
            rules={{ required: "Date of birth is required" }}
          />

          <ControlledInput
            control={control}
            name="password"
            label="Password"
            placeholder="Min. 8 characters"
            secureTextEntry
            textContentType="newPassword"
            autoComplete="password"
            returnKeyType="next"
            rules={{
              required: "Password is required",
              minLength: {
                value: 8,
                message: "Password must be at least 8 characters",
              },
            }}
          />

          <ControlledInput
            control={control}
            name="confirmPassword"
            label="Confirm Password"
            placeholder="Repeat your password"
            secureTextEntry
            textContentType="newPassword"
            autoComplete="password"
            returnKeyType="done"
            rules={{
              required: "Please confirm your password",
              validate: (value: string) =>
                value === passwordValue || "Passwords do not match",
            }}
          />
        </View>

        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={[
              styles.registerButton,
              isLoading && styles.registerButtonDisabled,
            ]}
            onPress={handleSubmit(onSubmit)}
            disabled={isLoading}
          >
            {isLoading ? (
              <ActivityIndicator color="#FFF" />
            ) : (
              <Text style={styles.registerButtonText}>{t("Sign Up")}</Text>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.loginTextContainer}
            onPress={() => router.push("/login")}
            disabled={isLoading}
          >
            <Text style={styles.loginText}>
              {t("Already have an account?")}{" "}
              <Text style={styles.loginTextBold}>{t("Log in")}</Text>
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.dividerContainer}>
          <View style={styles.divider} />
          <Text style={styles.dividerText}>{t("OR")}</Text>
          <View style={styles.divider} />
        </View>

        <View style={styles.emergencyContainer}>
          <Text style={styles.emergencyPrompt}>{t("Need help right now?")}</Text>
          <TouchableOpacity
            style={styles.emergencyButton}
            onPress={chooseEmergencyCall}
          >
            <Ionicons
              name="call"
              size={24}
              color="#FFF"
              style={styles.emergencyIcon}
            />
            <Text style={styles.emergencyButtonText}>{t("CALL FOR HELP")}</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default Register;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F9FA",
  },
  scrollContainer: {
    flexGrow: 1,
    padding: 24,
    paddingTop: 60,
    paddingBottom: 40,
  },
  headerContainer: {
    alignItems: "center",
    marginBottom: 32,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#1D3557",
  },
  subtitle: {
    fontSize: 15,
    color: "#457B9D",
    marginTop: 5,
  },
  formContainer: {
    width: "100%",
    marginBottom: 8,
  },
  buttonContainer: {
    width: "100%",
    alignItems: "center",
    marginTop: 8,
  },
  registerButton: {
    backgroundColor: "#1D3557",
    width: "100%",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },
  registerButtonDisabled: {
    opacity: 0.7,
  },
  registerButtonText: {
    color: "#FFF",
    fontWeight: "bold",
    fontSize: 18,
  },
  loginTextContainer: {
    marginTop: 15,
  },
  loginText: {
    color: "#457B9D",
    fontSize: 14,
  },
  loginTextBold: {
    fontWeight: "bold",
    color: "#1D3557",
  },
  dividerContainer: {
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
    marginVertical: 25,
  },
  divider: {
    flex: 1,
    height: 1,
    backgroundColor: "#D3D3D3",
  },
  dividerText: {
    marginHorizontal: 10,
    color: "#A0A0A0",
    fontWeight: "bold",
  },
  emergencyContainer: {
    width: "100%",
    alignItems: "center",
    backgroundColor: "#FFF",
    padding: 20,
    borderRadius: 15,
    borderColor: "#FFB3B3",
    borderWidth: 2,
    shadowColor: "#E63946",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  emergencyPrompt: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#E63946",
    marginBottom: 10,
  },
  emergencyButton: {
    backgroundColor: "#E63946",
    flexDirection: "row",
    width: "100%",
    padding: 18,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  emergencyIcon: {
    marginRight: 10,
  },
  emergencyButtonText: {
    color: "#FFF",
    fontWeight: "bold",
    fontSize: 18,
    letterSpacing: 1,
  },
});
