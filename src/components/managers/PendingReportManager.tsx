import { useSendPending } from "@/hooks/useSendPending";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { loadPendingReport } from "@/redux/modules/pending-report/slice";
import NetInfo from "@react-native-community/netinfo";
import { useEffect } from "react";
import { AppState } from "react-native";

const RETRY_MS = 10_000;

/** Keeps trying to send a stored report while the app is open. */
const PendingReportManager = () => {
  const dispatch = useAppDispatch();
  const userId = useAppSelector((state) => state.auth.user?.id);
  const { item, needsConfirmation, rejection } = useAppSelector(
    (state) => state.pendingReport,
  );
  const sendPending = useSendPending();
  const canRetry = !!item && !needsConfirmation && !rejection;

  useEffect(() => {
    if (userId) void dispatch(loadPendingReport(userId));
  }, [dispatch, userId]);

  useEffect(() => {
    if (!canRetry) return;

    const retry = () => {
      if (AppState.currentState === "active") void sendPending();
    };
    // Also on a timer: the network can be fine while the server is not
    const timer = setInterval(retry, RETRY_MS);
    const unsubscribe = NetInfo.addEventListener(({ isConnected }) => {
      if (isConnected) retry();
    });
    const appState = AppState.addEventListener("change", retry);
    return () => {
      clearInterval(timer);
      unsubscribe();
      appState.remove();
    };
  }, [canRetry, sendPending]);

  return null;
};

export default PendingReportManager;
