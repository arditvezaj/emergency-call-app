import { useAppSelector } from "@/redux/hooks";
import { AntDesign } from "@expo/vector-icons";
import { ReactNode } from "react";
import { useTranslation } from "react-i18next";
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";

interface Props {
  showModal: boolean;
  toggleModal: () => void;
  title: string;
  children: ReactNode;
  hasXButton?: boolean;
  insideModal?: boolean;
}

const ModalContainer = ({
  showModal,
  toggleModal,
  title,
  children,
  hasXButton = true,
}: Props) => {
  const { themeColors } = useAppSelector((state) => state.theme);
  const { t } = useTranslation();

  return (
    <Modal transparent={true} visible={showModal} animationType="fade">
      <TouchableWithoutFeedback onPress={toggleModal}>
        <View style={styles.overlay} />
      </TouchableWithoutFeedback>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <View style={styles.centeredView}>
          <View
            style={[styles.modalView, { backgroundColor: themeColors.card }]}
          >
            <View
              style={[
                styles.header,
                {
                  justifyContent: hasXButton ? "space-between" : "center",
                },
              ]}
            >
              {hasXButton && <View style={{ width: 24 }} />}
              <Text style={[styles.title, { color: themeColors.text }]}>
                {t(title)}
              </Text>
              {hasXButton && (
                <TouchableOpacity onPress={toggleModal}>
                  <AntDesign name="close" size={18} color={themeColors.text} />
                </TouchableOpacity>
              )}
            </View>
            <View style={styles.scrollContainer}>{children}</View>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
};

export default ModalContainer;

const styles = StyleSheet.create({
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0, 0, 0, 0.4)",
  },
  centeredView: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
  },
  modalView: {
    borderRadius: 15,
    padding: 20,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    width: "94%",
    maxHeight: "92%",
  },
  header: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
    textAlign: "center",
  },
  scrollContainer: {
    width: "100%",
  },
});
