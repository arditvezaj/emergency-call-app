import Header from "@/components/atoms/Header";
import ControlledInput from "@/components/form/ControlledInput";
import ActionButton from "@/components/ui/ActionButton";
import ViewContainer from "@/components/ui/ViewContainer";
import { useAppSelector } from "@/redux/hooks";
import { selectCurrentUser } from "@/redux/modules/auth/slice";
import { useLoginMutation } from "@/redux/services/auth/api";
import { useChangePasswordMutation } from "@/redux/services/profile/api";
import { getErrorMessage } from "@/utils/api-error";
import { useRouter } from "expo-router";
import { FieldValues, useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
} from "react-native";

const ChangePassword = () => {
  const { t } = useTranslation();
  const router = useRouter();
  const user = useAppSelector(selectCurrentUser);
  const [changePassword, { isLoading: isChanging }] =
    useChangePasswordMutation();
  const [login, { isLoading: isSigningIn }] = useLoginMutation();
  const { control, handleSubmit, getValues } = useForm<FieldValues>({
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
  });

  const onSubmit = async ({ currentPassword, newPassword }: FieldValues) => {
    try {
      await changePassword({ currentPassword, newPassword }).unwrap();
    } catch (error) {
      Alert.alert(t("Password not changed"), getErrorMessage(error));
      return;
    }

    // The change ended every session, also the one of this phone
    if (user) {
      await login({ email: user.email, password: newPassword })
        .unwrap()
        .catch(() => undefined);
    }
    Alert.alert(
      t("Password changed"),
      t("Other devices have to log in again."),
    );
    router.back();
  };

  return (
    <ViewContainer>
      <Header title="Change password" backButton />
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
        >
          <ControlledInput
            control={control}
            name="currentPassword"
            label="Current password"
            secureTextEntry
            textContentType="password"
            autoComplete="password"
            rules={{ required: "Enter your current password" }}
          />
          <ControlledInput
            control={control}
            name="newPassword"
            label="New password"
            placeholder="Min. 8 characters"
            secureTextEntry
            textContentType="newPassword"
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
            returnKeyType="done"
            rules={{
              validate: (value: string) =>
                value === getValues("newPassword") || "Passwords do not match",
            }}
          />
          <ActionButton
            title={t("Change password")}
            loading={isChanging || isSigningIn}
            onPress={handleSubmit(onSubmit)}
          />
        </ScrollView>
      </KeyboardAvoidingView>
    </ViewContainer>
  );
};

export default ChangePassword;

const styles = StyleSheet.create({ content: { padding: 20 } });
