import { useAppSelector } from "@/redux/hooks";
// import { useDeleteAccountMutation } from "@/redux/services/auth/api";
import { useDeleteAccountMutation } from "@/redux/services/auth/api";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import Toast from "react-native-toast-message";
import ModalContainer from "../ui/ModalContainer";

interface Props {
  personalNumber: string;
  showDeleteAccountModal: boolean;
  toggleDeleteAccountModal: () => void;
  logoutHandler: () => void;
}

const DeleteAccountModal = ({
  personalNumber,
  showDeleteAccountModal,
  toggleDeleteAccountModal,
  logoutHandler,
}: Props) => {
  const [confirm, setConfirm] = useState("");
  const [deleteAccount] = useDeleteAccountMutation();
  const { t } = useTranslation();
  const { themeColors } = useAppSelector((state) => state.theme);

  const deleteAccountHandler = async () => {
    try {
      await deleteAccount(String(personalNumber)).unwrap();
      Toast.show({
        type: "success",
        text1: t("Account deleted successfully"),
        position: "top",
        visibilityTime: 3000,
      });
      logoutHandler();
    } catch (error) {
      toggleDeleteAccountModal();
      Toast.show({
        type: "error",
        text1: t("An error occurred, please try again later"),
        position: "top",
        visibilityTime: 3000,
      });
    }
  };

  return (
    <ModalContainer
      showModal={showDeleteAccountModal}
      toggleModal={toggleDeleteAccountModal}
      title="Delete account"
      hasXButton
      insideModal
    >
      <Text style={[styles.text, { marginTop: 5, color: themeColors.text }]}>
        {t(
          "This will permanently delete your account and all associated data.",
        )}
      </Text>
      <View style={styles.textContainer}>
        <Text style={[styles.text, { color: themeColors.text }]}>
          {t("• Your data cannot be recovered")}
        </Text>
        <Text style={[styles.text, { color: themeColors.text }]}>
          {t("• You will lose access immediately")}
        </Text>
        <Text style={[styles.text, { color: themeColors.text }]}>
          {t("• This action is irreversible")}
        </Text>
      </View>
      <Text style={[styles.text, { color: themeColors.text }]}>
        {t("To confirm, type ")}
        <Text style={{ fontWeight: "700" }}>"{t("delete")}"</Text>
        {t(" in the field below")}
      </Text>
      <TextInput
        value={confirm}
        onChangeText={(text) => setConfirm(text)}
        autoCapitalize="none"
        autoCorrect={false}
        placeholder={t("Type 'delete' to confirm")}
        style={[styles.textInput, { color: themeColors.text }]}
        placeholderTextColor="#808080"
      />
      <View style={styles.buttonsContainer}>
        <TouchableOpacity
          style={[styles.button, { backgroundColor: "#d3d3d3" }]}
          onPress={toggleDeleteAccountModal}
        >
          <Text style={[styles.buttonText, { color: "#000" }]}>
            {t("Cancel")}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.button,
            {
              backgroundColor:
                confirm !== t("delete") ? "#fd9292ff" : "darkred",
            },
          ]}
          onPress={deleteAccountHandler}
          disabled={confirm !== t("delete")}
        >
          <Text style={styles.buttonText}>{t("Delete")}</Text>
        </TouchableOpacity>
      </View>
    </ModalContainer>
  );
};

export default DeleteAccountModal;

const styles = StyleSheet.create({
  buttonsContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 14,
    marginTop: 10,
  },
  button: {
    width: "48%",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    gap: 8,
  },
  buttonText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
  },
  textContainer: {
    gap: 8,
    marginTop: 15,
    marginBottom: 20,
  },
  text: {
    color: "#333",
    fontSize: 15,
    fontWeight: "400",
  },
  textInput: {
    fontSize: 15,
    fontWeight: "400",
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#c0bebeff",
    padding: 11,
    borderRadius: 8,
    marginTop: 6,
    height: 45,
  },
});
