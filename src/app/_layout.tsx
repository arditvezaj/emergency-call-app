import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { setThemeFromSystem } from "@/redux/modules/theme/slice";
import Providers from "@/redux/provider";
import "@/utils/i18n";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect } from "react";
import { useColorScheme } from "react-native";

const RootLayout = () => {
  const colorScheme = useColorScheme();
  const dispatch = useAppDispatch();
  const { mode } = useAppSelector((state) => state.theme);

  useEffect(() => {
    if (colorScheme === "light" || colorScheme === "dark") {
      dispatch(setThemeFromSystem(colorScheme));
    }
  }, [colorScheme]);

  return (
    <>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="login" options={{ headerShown: false }} />
        <Stack.Screen name="register" options={{ headerShown: false }} />
        <Stack.Screen name="add-report" options={{ headerShown: false }} />
        <Stack.Screen name="report-success" options={{ headerShown: false }} />
        <Stack.Screen name="edit-profile" options={{ headerShown: false }} />
        <Stack.Screen name="help-center" options={{ headerShown: false }} />
        <Stack.Screen name="privacy-policy" options={{ headerShown: false }} />
      </Stack>
      <StatusBar style={mode === "dark" ? "light" : "dark"} />
    </>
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
