import { forgetPushToken, useRegisterPush } from "@/hooks/useRegisterPush";
import { useAppDispatch } from "@/redux/hooks";
import { apiSlice } from "@/redux/services/api-slice";
import { Notifications, stopPush } from "@/utils/push";
import type { NotificationResponse } from "expo-notifications";
import { useRouter, useSegments } from "expo-router";
import { useEffect, useState } from "react";
import { AppState } from "react-native";

/** Keeps this phone registered for push and opens the report of a tapped one. */
const PushNotificationsManager = () => {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const segments = useSegments();
  const registerPush = useRegisterPush();
  const [tappedReportId, setTappedReportId] = useState<string | null>(null);

  // Never asks for permission: that happens on the report screen, so the
  // question cannot get in the way of someone who opens the app to get help
  useEffect(() => {
    void registerPush();
    const appState = AppState.addEventListener("change", (state) => {
      if (state === "active") void registerPush();
    });
    return () => appState.remove();
  }, [registerPush]);

  // This component is only on the screen while someone is signed in
  useEffect(
    () => () => {
      forgetPushToken();
      void stopPush();
    },
    [],
  );

  useEffect(() => {
    if (!Notifications) return;

    const refresh = () =>
      dispatch(apiSlice.util.invalidateTags(["Notifications", "Report"]));
    const tapped = (response: NotificationResponse | null) => {
      const reportId = response?.notification.request.content.data?.reportId;
      if (typeof reportId !== "string") return;
      Notifications?.clearLastNotificationResponse();
      setTappedReportId(reportId);
      refresh();
    };

    // The tap that started the app came before this listener
    tapped(Notifications.getLastNotificationResponse());
    const received = Notifications.addNotificationReceivedListener(refresh);
    const responses =
      Notifications.addNotificationResponseReceivedListener(tapped);
    return () => {
      received.remove();
      responses.remove();
    };
  }, [dispatch]);

  // The start and login screens still redirect, which would hide the report
  const screen: string | undefined = segments[0];
  const isReady = !!screen && screen !== "login" && screen !== "register";
  useEffect(() => {
    if (!isReady || !tappedReportId) return;
    setTappedReportId(null);
    router.navigate({
      pathname: "/report/[id]",
      params: { id: tappedReportId },
    });
  }, [isReady, router, tappedReportId]);

  return null;
};

export default PushNotificationsManager;
