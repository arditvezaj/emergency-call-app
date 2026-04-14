import { useLoginMutation } from "@/redux/services/auth/api";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const [login, { isLoading }] = useLoginMutation();

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert("Error", "Please enter both email and password.");
      return;
    }

    try {
      await login({ email, password }).unwrap();
      router.replace("/(tabs)");
    } catch (err: any) {
      const message =
        err?.data?.message ?? "Login failed. Please check your credentials.";
      Alert.alert("Login Failed", message);
    }
  };

  const handleEmergencyBypass = () => {
    Alert.alert("EMERGENCY", "Bypassing login to open emergency dialer!");
  };

  const registerHandler = () => router.push("/register");

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <View style={styles.headerContainer}>
        <Ionicons name="warning" size={80} color="#E63946" />
        <Text style={styles.title}>RescueLine</Text>
        <Text style={styles.subtitle}>Fast, reliable emergency reporting.</Text>
      </View>

      <View style={styles.inputContainer}>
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
          placeholder="Password"
          placeholderTextColor="#A0A0A0"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          editable={!isLoading}
        />
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[styles.loginButton, isLoading && styles.loginButtonDisabled]}
          onPress={handleLogin}
          disabled={isLoading}
        >
          {isLoading ? (
            <ActivityIndicator color="#FFF" />
          ) : (
            <Text style={styles.loginButtonText}>Login</Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.registerTextContainer}
          onPress={registerHandler}
          disabled={isLoading}
        >
          <Text style={styles.registerText}>
            New here?{" "}
            <Text style={styles.registerTextBold}>Create an account</Text>
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.dividerContainer}>
        <View style={styles.divider} />
        <Text style={styles.dividerText}>OR</Text>
        <View style={styles.divider} />
      </View>

      <View style={styles.emergencyContainer}>
        <Text style={styles.emergencyPrompt}>In immediate danger?</Text>
        <TouchableOpacity
          style={styles.emergencyButton}
          onPress={handleEmergencyBypass}
        >
          <Ionicons
            name="call"
            size={24}
            color="#FFF"
            style={styles.emergencyIcon}
          />
          <Text style={styles.emergencyButtonText}>QUICK SOS / REPORT</Text>
        </TouchableOpacity>
        <Text style={styles.emergencySubtext}>
          No login required for life-threatening emergencies.
        </Text>
      </View>
    </KeyboardAvoidingView>
  );
};

export default Login;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F9FA",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  headerContainer: {
    alignItems: "center",
    marginBottom: 40,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#1D3557",
    marginTop: 10,
  },
  subtitle: {
    fontSize: 16,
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
    marginTop: 10,
    borderColor: "#E0E0E0",
    borderWidth: 1,
    fontSize: 16,
  },
  buttonContainer: {
    width: "100%",
    alignItems: "center",
  },
  loginButton: {
    backgroundColor: "#1D3557",
    width: "100%",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },
  loginButtonDisabled: {
    opacity: 0.7,
  },
  loginButtonText: {
    color: "#FFF",
    fontWeight: "bold",
    fontSize: 18,
  },
  registerTextContainer: {
    marginTop: 15,
  },
  registerText: {
    color: "#457B9D",
    fontSize: 14,
  },
  registerTextBold: {
    fontWeight: "bold",
    color: "#1D3557",
  },
  dividerContainer: {
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
    marginVertical: 30,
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
  emergencySubtext: {
    color: "#7D7D7D",
    fontSize: 12,
    marginTop: 10,
    textAlign: "center",
  },
});
