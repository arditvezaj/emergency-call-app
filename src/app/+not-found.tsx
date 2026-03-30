import { Link, Stack } from "expo-router";
import { useTranslation } from "react-i18next";
import { StyleSheet, Text, View } from "react-native";

const NotFoundScreen = () => {
  const { t } = useTranslation();
  return (
    <>
      <Stack.Screen options={{ title: t("Oops!") }} />
      <View style={styles.container}>
        <Text>{t("This screen does not exist.")}</Text>
        <Link href="/(tabs)" style={styles.link}>
          <Text>{t("Go to home screen!")}</Text>
        </Link>
      </View>
    </>
  );
};

export default NotFoundScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  link: {
    marginTop: 15,
    paddingVertical: 15,
  },
});
