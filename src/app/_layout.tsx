import Providers from "@/redux/provider";
import "@/utils/i18n";
import { Stack } from "expo-router";

const RootLayout = () => {
  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="add-report" options={{ headerShown: false }} />
      <Stack.Screen name="report-success" options={{ headerShown: false }} />
      <Stack.Screen name="edit-profile" options={{ headerShown: false }} />
      <Stack.Screen name="help-center" options={{ headerShown: false }} />
      <Stack.Screen name="privacy-policy" options={{ headerShown: false }} />
    </Stack>
  );
};

const Wrapper = () => {
  return (
    <Providers>
      <RootLayout />
    </Providers>
  );
};

export default Wrapper;
