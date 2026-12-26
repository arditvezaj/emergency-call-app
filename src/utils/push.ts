import Constants from "expo-constants";
import { isRunningInExpoGo } from "expo";
import { Platform } from "react-native";

type NotificationsModule = typeof import("expo-notifications");

// Expo Go on Android has no push support and shows an error on import
const isSupported =
  Platform.OS === "ios" || (Platform.OS === "android" && !isRunningInExpoGo());

export const Notifications: NotificationsModule | null = isSupported
  ? // eslint-disable-next-line @typescript-eslint/no-require-imports
    (require("expo-notifications") as NotificationsModule)
  : null;

/** The API sends to this Android channel, so the name must stay the same. */
const CHANNEL_ID = "reports";

// Also show updates while the app is on the screen
Notifications?.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

/**
 * The address of this phone for push notifications. Null if push does not work
 * here or the user did not allow it. Only `ask` shows the permission question.
 */
export const getPushToken = async (
  channelName: string,
  ask: boolean,
): Promise<string | null> => {
  const projectId: string | undefined =
    Constants.expoConfig?.extra?.eas?.projectId ??
    Constants.easConfig?.projectId;
  // Created by `eas init`, see the README
  if (!Notifications || !projectId) return null;

  if (Platform.OS === "android") {
    // Android asks for permission only once a channel exists
    await Notifications.setNotificationChannelAsync(CHANNEL_ID, {
      name: channelName,
      importance: Notifications.AndroidImportance.HIGH,
    });
  }

  let permission = await Notifications.getPermissionsAsync();
  if (!permission.granted && permission.canAskAgain && ask) {
    permission = await Notifications.requestPermissionsAsync();
  }
  if (!permission.granted) return null;

  const { data } = await Notifications.getExpoPushTokenAsync({ projectId });
  return data;
};

/** After sign-out this phone must not show updates of the previous user. */
export const stopPush = async () => {
  if (!Notifications) return;
  try {
    await Notifications.dismissAllNotificationsAsync();
    // Works without a connection, unlike telling the API
    await Notifications.unregisterForNotificationsAsync();
  } catch {
    // Nothing was registered
  }
};
