import { colors } from "@/constants/colors";
import { ControlledInputProps } from "@/constants/types";
import { useAppSelector } from "@/redux/hooks";
import { Ionicons } from "@expo/vector-icons";
import { usePathname } from "expo-router";
import { useCallback, useState } from "react";
import { Controller } from "react-hook-form";
import { useTranslation } from "react-i18next";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const ControlledInput = <T extends Record<string, number>>({
  control,
  name,
  label,
  placeholder,
  secureTextEntry: initialSecureTextEntry = false,
  keyboardType = "default",
  rules,
  textContentType,
  autoCapitalize = "none",
  autoCorrect = false,
  autoComplete,
  returnKeyType = "next",
  maxLength,
}: ControlledInputProps<T>) => {
  const pathname = usePathname();
  const isSignup = pathname === "/signup";
  const [secureTextEntry, setSecureTextEntry] = useState(
    initialSecureTextEntry,
  );
  const { themeColors } = useAppSelector((state) => state.theme);

  const isPassword = textContentType === "password" || initialSecureTextEntry;

  const togglePassword = useCallback(() => {
    setSecureTextEntry((prev) => !prev);
  }, []);

  const { t } = useTranslation();

  return (
    <Controller
      control={control}
      name={name}
      rules={rules}
      render={({ field: { onChange, value }, fieldState: { error } }) => (
        <View style={isSignup && { flex: 1 }}>
          <Text style={[styles.label, { color: themeColors.text }]}>
            {t(label)}
          </Text>
          <View
            style={[
              isPassword && [
                styles.passwordInput,
                { backgroundColor: themeColors.input },
              ],
              {
                marginTop: 5,
                marginBottom: error ? 2 : 12,
                borderColor: error
                  ? colors.errorBorder
                  : themeColors.borderColor,
              },
            ]}
          >
            <TextInput
              placeholder={t(placeholder || label)}
              placeholderTextColor="#9CA3AF"
              value={value}
              onChangeText={onChange}
              secureTextEntry={secureTextEntry}
              keyboardType={keyboardType}
              textContentType={textContentType}
              autoCapitalize={autoCapitalize}
              autoComplete={autoComplete}
              autoCorrect={autoCorrect}
              returnKeyType={returnKeyType}
              maxLength={maxLength}
              style={[
                styles.input,
                {
                  backgroundColor: themeColors.input,
                  color: themeColors.text,
                },
                isPassword
                  ? { flex: 1 }
                  : {
                      width: "100%",
                      borderWidth: 1,
                      borderColor: error
                        ? colors.errorBorder
                        : themeColors.borderColor,
                    },
              ]}
              accessibilityLabel={label}
            />
            {isPassword && (
              <TouchableOpacity
                onPress={togglePassword}
                style={styles.iconContainer}
                accessibilityLabel={secureTextEntry ? "Show" : "Hide"}
                accessibilityRole="button"
              >
                <Ionicons
                  name={secureTextEntry ? "eye-outline" : "eye-off-outline"}
                  size={24}
                  color="gray"
                  style={styles.icon}
                />
              </TouchableOpacity>
            )}
          </View>
          {error?.message && (
            <Text style={styles.errorText}>{t(error.message)}</Text>
          )}
        </View>
      )}
    />
  );
};

export default ControlledInput;

const styles = StyleSheet.create({
  label: {
    fontWeight: "500",
    fontSize: 14,
  },
  passwordInput: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.borderColor,
    marginTop: 5,
  },
  input: {
    height: 45,
    fontSize: 14,
    padding: 10,
    borderRadius: 8,
  },
  errorText: {
    color: colors.errorText,
    fontSize: 12,
    marginBottom: 12,
    marginLeft: 2,
  },
  iconContainer: {
    padding: 10,
    marginRight: 5,
  },
  icon: {
    width: 24,
    height: 24,
  },
});
