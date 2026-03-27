import "@/utils/i18n";
import { Stack } from "expo-router";

const RootLayout = () => {
  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="report-accident" options={{ headerShown: false }} />
      <Stack.Screen name="report-success" options={{ headerShown: false }} />
    </Stack>
  );
};

export default RootLayout;
