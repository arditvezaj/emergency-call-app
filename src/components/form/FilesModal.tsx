import { Feather, FontAwesome5 } from "@expo/vector-icons";
import { useTranslation } from "react-i18next";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import ModalContainer from "../ui/ModalContainer";

interface Props {
  showModal: boolean;
  toggleModal: () => void;
  title: string;
  selectImage: (bool: boolean) => void;
}

const FilesModal = ({ showModal, toggleModal, title, selectImage }: Props) => {
  const { t } = useTranslation();
  return (
    <ModalContainer
      showModal={showModal}
      toggleModal={toggleModal}
      title={t(title)}
    >
      <View style={styles.container}>
        <TouchableOpacity
          style={styles.button}
          onPress={() => selectImage(false)}
        >
          <Feather name="camera" size={35} />
          <Text style={styles.buttonText}>{t("Camera")}</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.button}
          onPress={() => selectImage(true)}
        >
          <FontAwesome5 name="images" size={35} />
          <Text style={styles.buttonText}>{t("Gallery")}</Text>
        </TouchableOpacity>
      </View>
    </ModalContainer>
  );
};

export default FilesModal;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 30,
    marginVertical: 10,
  },
  button: {
    alignItems: "center",
    gap: 15,
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 8,
    backgroundColor: "#efefef",
  },
  buttonText: {
    fontSize: 15,
    fontWeight: "500",
    color: "#333",
  },
  message: {
    textAlign: "center",
    paddingBottom: 10,
  },
});
