import { useAppDispatch } from "@/redux/hooks";
import {
  confirmPendingReport,
  retryPendingReport,
} from "@/redux/modules/pending-report/slice";
import { usePathname, useRouter } from "expo-router";
import { useCallback, useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { Alert } from "react-native";

/** Sends the stored report and tells the user once it really arrived. */
export const useSendPending = () => {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const { t } = useTranslation();
  const pathname = usePathname();
  const currentPath = useRef(pathname);
  useEffect(() => {
    currentPath.current = pathname;
  }, [pathname]);

  return useCallback(
    async ({ confirmed = false } = {}) => {
      const result = await dispatch(
        confirmed ? confirmPendingReport() : retryPendingReport(),
      );
      if (result.status !== "sent") return;

      const href = {
        pathname: "/report/[id]" as const,
        params: { id: result.report.id, sent: "1" },
      };
      if (currentPath.current === "/pending-report") {
        router.replace(href);
      } else {
        Alert.alert(
          t("Your report was sent"),
          t("The connection is back and the server received your report."),
          [
            { text: t("Close"), style: "cancel" },
            { text: t("Open report"), onPress: () => router.push(href) },
          ],
        );
      }
    },
    [dispatch, router, t],
  );
};
