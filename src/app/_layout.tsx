import LocationSharingManager from "@/components/managers/LocationSharingManager";
import PendingReportManager from "@/components/managers/PendingReportManager";
import PushNotificationsManager from "@/components/managers/PushNotificationsManager";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { loadTheme } from "@/redux/modules/theme/slice";
import Providers from "@/redux/provider";
import { apiSlice } from "@/redux/services/api-slice";
import { useGetUserFromStorageQuery } from "@/redux/services/storage/api";
import "@/utils/i18n";
import { Stack, useRouter, useSegments } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect, useRef } from "react";
import {
  ActivityIndicator,
  StyleSheet,
  useColorScheme,
  View,
} from "react-native";
import Toast from "react-native-toast-message";

const RootLayout = () => {
  const colorScheme = useColorScheme();
  const dispatch = useAppDispatch();
  const { mode } = useAppSelector((state) => state.theme);
  const { isAuthenticated } = useAppSelector((state) => state.auth);

  const { isLoading: isRestoringSession } = useGetUserFromStorageQuery();

  const segments = useSegments();
  const router = useRouter();

  // Skip auth redirect on the very first render — the Root Layout navigator
  // is not yet mounted at that point, causing expo-router to throw.
  // index.tsx handles the initial route via <Redirect> (safe, declarative).
  const isMounted = useRef(false);

  useEffect(() => {
    // The choice made in the settings, or else the one of the phone
    void dispatch(loadTheme());
  }, [colorScheme, dispatch]);

  // The next user of this phone must not see data of the previous one
  const wasAuthenticated = useRef(false);
  useEffect(() => {
    if (wasAuthenticated.current && !isAuthenticated) {
      dispatch(apiSlice.util.resetApiState());
    }
    wasAuthenticated.current = isAuthenticated;
  }, [dispatch, isAuthenticated]);

  // Auth gate: only runs after the navigator has mounted (second+ render).
  // Handles logout redirect when the user is on a protected screen.
  useEffect(() => {
    if (!isMounted.current) {
      isMounted.current = true;
      return;
    }

    if (isRestoringSession) return;

    const inAuthRoute = segments[0] === "login" || segments[0] === "register";

    if (!isAuthenticated && !inAuthRoute) {
      router.replace("/login");
    } else if (isAuthenticated && inAuthRoute) {
      router.replace("/(tabs)");
    }
    // `segments` and `router` are left out: this is only for sign-in and sign-out
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAuthenticated, isRestoringSession]);

  return (
    <>
      <Stack>
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="login" options={{ headerShown: false }} />
        <Stack.Screen name="register" options={{ headerShown: false }} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="add-report" options={{ headerShown: false }} />
        <Stack.Screen name="report/[id]" options={{ headerShown: false }} />
        <Stack.Screen name="pending-report" options={{ headerShown: false }} />
        <Stack.Screen name="notifications" options={{ headerShown: false }} />
        <Stack.Screen
          name="change-password"
          options={{ headerShown: false }}
        />
        <Stack.Screen name="edit-profile" options={{ headerShown: false }} />
        <Stack.Screen name="help-center" options={{ headerShown: false }} />
        <Stack.Screen name="privacy-policy" options={{ headerShown: false }} />
      </Stack>

      {/* Splash overlay while restoring session from SecureStore */}
      {isRestoringSession && (
        <View style={styles.splashOverlay}>
          <ActivityIndicator size="large" color="#E63946" />
        </View>
      )}

      {isAuthenticated && (
        <>
          <PendingReportManager />
          <LocationSharingManager />
          <PushNotificationsManager />
        </>
      )}

      {/* The login and register screens are always light */}
      <StatusBar style={mode === "dark" && isAuthenticated ? "light" : "dark"} />
      <Toast />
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

const styles = StyleSheet.create({
  splashOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "#F8F9FA",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 999,
  },
});
