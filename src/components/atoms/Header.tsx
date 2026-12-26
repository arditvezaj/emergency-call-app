import { useAppSelector } from "@/redux/hooks";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useTranslation } from "react-i18next";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface HeaderProps {
  title: string;
  backButton?: boolean;
}

const Header = ({ title, backButton }: HeaderProps) => {
  const router = useRouter();
  const { t } = useTranslation();
  const { themeColors } = useAppSelector((state) => state.theme);

  const backHandler = () => router.back();

  return (
    <View
      style={[
        styles.header,
        { justifyContent: backButton ? "space-between" : "center" },
      ]}
    >
      {backButton && (
        <TouchableOpacity style={styles.backButton} onPress={backHandler}>
          <Ionicons name="chevron-back" size={28} color={themeColors.text} />
        </TouchableOpacity>
      )}
      <Text style={[styles.title, { color: themeColors.text }]}>
        {t(title)}
      </Text>
      {backButton && <View style={{ width: 32 }} />}
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",

    paddingHorizontal: 20,
    paddingVertical: 25,
  },
  title: { fontSize: 20, fontWeight: "700" },
  backButton: { padding: 5, paddingLeft: 0 },
});
