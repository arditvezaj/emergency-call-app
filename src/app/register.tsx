import { useRegisterMutation } from "@/redux/services/auth/api";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const Register = () => {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const router = useRouter();

  const [register, { isLoading }] = useRegisterMutation();

  const handleRegister = async () => {
    if (!fullName || !email || !phone || !password || !confirmPassword) {
      Alert.alert(
        "Missing Information",
        "Please fill out all fields so responders have your details.",
      );
      return;
    }
    if (password !== confirmPassword) {
      Alert.alert("Error", "Passwords do not match.");
      return;
    }

    try {
      await register({ fullName, email, phoneNumber: phone, password }).unwrap();
      Alert.alert(
        "Account Created",
        "Your profile has been saved. Please log in.",
        [{ text: "OK", onPress: () => router.replace("/login") }],
      );
    } catch (err: any) {
      const message =
        err?.data?.message ?? "Registration failed. Please try again.";
      Alert.alert("Sign Up Failed", message);
    }
  };

  const handleEmergencyBypass = () => {
    Alert.alert(
      "EMERGENCY",
      "Bypassing registration to open emergency dialer!",
    );
  };

  const loginHandler = () => router.push("/login");

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.headerContainer}>
          <Ionicons name="shield-checkmark" size={60} color="#1D3557" />
          <Text style={styles.title}>Create Account</Text>
          <Text style={styles.subtitle}>Help responders know who you are.</Text>
        </View>

        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="Full Name"
            placeholderTextColor="#A0A0A0"
            value={fullName}
            onChangeText={setFullName}
            editable={!isLoading}
          />
          <TextInput
            style={styles.input}
            placeholder="Email Address"
            placeholderTextColor="#A0A0A0"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            editable={!isLoading}
          />
          <TextInput
            style={styles.input}
            placeholder="Phone Number (Mobile)"
            placeholderTextColor="#A0A0A0"
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
            editable={!isLoading}
          />
          <TextInput
            style={styles.input}
            placeholder="Password"
            placeholderTextColor="#A0A0A0"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            editable={!isLoading}
          />
          <TextInput
            style={styles.input}
            placeholder="Confirm Password"
            placeholderTextColor="#A0A0A0"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            secureTextEntry
            editable={!isLoading}
          />
        </View>

        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={[
              styles.registerButton,
              isLoading && styles.registerButtonDisabled,
            ]}
            onPress={handleRegister}
            disabled={isLoading}
          >
            {isLoading ? (
              <ActivityIndicator color="#FFF" />
            ) : (
              <Text style={styles.registerButtonText}>Sign Up</Text>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.loginTextContainer}
            onPress={loginHandler}
            disabled={isLoading}
          >
            <Text style={styles.loginText}>
              Already have an account?{" "}
              <Text style={styles.loginTextBold}>Log in</Text>
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.dividerContainer}>
          <View style={styles.divider} />
          <Text style={styles.dividerText}>OR</Text>
          <View style={styles.divider} />
        </View>

        <View style={styles.emergencyContainer}>
          <Text style={styles.emergencyPrompt}>Need help right now?</Text>
          <TouchableOpacity
            style={styles.emergencyButton}
            onPress={handleEmergencyBypass}
          >
            <Ionicons
              name="warning"
              size={24}
              color="#FFF"
              style={styles.emergencyIcon}
            />
            <Text style={styles.emergencyButtonText}>SKIP TO EMERGENCY</Text>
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
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    paddingTop: 60,
    paddingBottom: 40,
  },
  headerContainer: {
    alignItems: "center",
    marginBottom: 30,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#1D3557",
    marginTop: 10,
  },
  subtitle: {
    fontSize: 15,
    color: "#457B9D",
    marginTop: 5,
  },
  inputContainer: {
    width: "100%",
    marginBottom: 20,
  },
  input: {
    backgroundColor: "#FFF",
    paddingHorizontal: 15,
    paddingVertical: 15,
    borderRadius: 10,
    marginTop: 12,
    borderColor: "#E0E0E0",
    borderWidth: 1,
    fontSize: 16,
  },
  buttonContainer: {
    width: "100%",
    alignItems: "center",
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
