import { useAppSelector } from "@/redux/hooks";
import { useSavePushTokenMutation } from "@/redux/services/notifications/api";
import { getPushToken } from "@/utils/push";
import { useCallback } from "react";
import { useTranslation } from "react-i18next";

/** What the API knows about this phone, so it is told only about changes. */
let registered: { key: string; token: string } | null = null;

export const registeredPushToken = () => registered?.token ?? null;
export const forgetPushToken = () => {
  registered = null;
};

/** Registers this phone for push notifications in the language of the app. */
export const useRegisterPush = () => {
  const userId = useAppSelector((state) => state.auth.user?.id);
  const { t, i18n } = useTranslation();
  const [savePushToken] = useSavePushTokenMutation();
  const language = i18n.language;

  return useCallback(
    async ({ ask = false } = {}) => {
      if (!userId) return;
      try {
        const token = await getPushToken(t("Report updates"), ask);
        const key = [userId, language, token].join(" ");
        if (!token || registered?.key === key) return;
        await savePushToken({ token, language }).unwrap();
        registered = { key, token };
      } catch {
        // Tried again when the app is opened; updates are also in the app
      }
    },
    [language, savePushToken, t, userId],
  );
};
