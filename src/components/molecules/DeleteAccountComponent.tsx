import SettingItem from "./SettingsItem";
import { useTranslation } from "react-i18next";

interface Props {
  toggleModal: () => void;
}

const DeleteAccountComponent = ({ toggleModal }: Props) => {
  const { t } = useTranslation();

  return (
    <SettingItem
      icon="trash"
      color="#FF3B30"
      bgColor="#FFEBEA"
      label={t("Delete account")}
      isLast={true}
      onPress={toggleModal}
    />
  );
};

export default DeleteAccountComponent;
