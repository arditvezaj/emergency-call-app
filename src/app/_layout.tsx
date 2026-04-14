import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { setThemeFromSystem } from "@/redux/modules/theme/slice";
import Providers from "@/redux/provider";
import { useGetUserFromStorageQuery } from "@/redux/services/storage/api";
import "@/utils/i18n";
import { Stack, useRouter, useSegments } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect } from "react";
import { ActivityIndicator, useColorScheme, View } from "react-native";

const RootLayout = () => {
  const colorScheme = useColorScheme();
  const dispatch = useAppDispatch();
  const { mode } = useAppSelector((state) => state.theme);
  const { isAuthenticated } = useAppSelector((state) => state.auth);

  const { isLoading: isRestoringSession } = useGetUserFromStorageQuery();

  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    if (colorScheme === "light" || colorScheme === "dark") {
      dispatch(setThemeFromSystem(colorScheme));
    }
  }, [colorScheme]);

  useEffect(() => {
    if (isRestoringSession) return;

    const inTabsGroup = segments[0] === "(tabs)";
    const inAuthRoute =
      segments[0] === "login" || segments[0] === "register";

    if (!isAuthenticated && !inAuthRoute) {
      router.replace("/login");
    } else if (isAuthenticated && !inTabsGroup) {
      router.replace("/(tabs)");
    }
  }, [isAuthenticated, isRestoringSession, segments]);

  if (isRestoringSession) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <>
      <Stack>
        <Stack.Screen name="login" options={{ headerShown: false }} />
        <Stack.Screen name="register" options={{ headerShown: false }} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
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
