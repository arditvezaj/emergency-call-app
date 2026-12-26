import type { Report } from "@/constants/types";
import type { AppDispatch, RootState } from "@/redux/store";
import {
  reportsApi,
  type CreateReportPayload,
} from "@/redux/services/reports/api";
import { getErrorMessage, getStatus } from "@/utils/api-error";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { logoutAuth } from "../auth/slice";
import { startSharing } from "../location-sharing/slice";

/** After this time the user decides whether the report is still true. */
const ASK_AFTER_MS = 10 * 60 * 1000;
/** Tolerated difference between the clocks of the phone and the server. */
const CLOCK_DIFFERENCE_MS = 10 * 60 * 1000;

export interface PendingReport {
  userId: string;
  payload: CreateReportPayload;
  createdAt: number;
  /** When the user last said that this report should be sent. */
  confirmedAt: number;
}

interface PendingReportState {
  item: PendingReport | null;
  sending: boolean;
  /** Too old to send without asking. */
  needsConfirmation: boolean;
  /** The server refused the report, so repeating it does not help. */
  rejection: string | null;
}

const initialState: PendingReportState = {
  item: null,
  sending: false,
  needsConfirmation: false,
  rejection: null,
};

const slice = createSlice({
  name: "pendingReport",
  initialState,
  reducers: {
    setItem: (_state, { payload }: PayloadAction<PendingReport | null>) => ({
      ...initialState,
      item: payload,
    }),
    setSending: (state, { payload }: PayloadAction<boolean>) => {
      state.sending = payload;
    },
    askForConfirmation: (state) => {
      state.needsConfirmation = true;
    },
    setRejection: (state, { payload }: PayloadAction<string>) => {
      state.rejection = payload;
    },
  },
  extraReducers: (builder) => {
    // It stays on the phone and is offered again after the next login
    builder.addCase(logoutAuth, () => initialState);
  },
});

const { setItem, setSending, askForConfirmation, setRejection } =
  slice.actions;
export default slice.reducer;

type Thunk<T> = (dispatch: AppDispatch, getState: () => RootState) => T;

export type SendResult =
  | { status: "sent"; report: Report }
  | { status: "pending" }
  | { status: "rejected"; message: string };

const storageKey = (userId: string) => `pending-report:${userId}`;

/** Losing the backup copy must never stop a report from being sent. */
const persist = async (userId: string, item: PendingReport | null) => {
  try {
    if (item) {
      await AsyncStorage.setItem(storageKey(userId), JSON.stringify(item));
    } else {
      await AsyncStorage.removeItem(storageKey(userId));
    }
  } catch (error) {
    console.warn("Could not store the pending report", error);
  }
};

/** A report the server got although its answer never reached this phone. */
const isSameReport = ({ payload, createdAt }: PendingReport, report: Report) =>
  report.status !== "Cancelled" &&
  report.emergencyType === payload.emergencyType &&
  report.details === payload.details &&
  Date.parse(report.createdAt) > createdAt - CLOCK_DIFFERENCE_MS &&
  // The location may have been updated since, but not before the first answer
  Math.abs(Number(report.latitude) - payload.latitude) < 1e-5 &&
  Math.abs(Number(report.longitude) - payload.longitude) < 1e-5;

const send =
  (item: PendingReport, isRetry: boolean): Thunk<Promise<SendResult>> =>
  async (dispatch) => {
    const finish = async (report: Report): Promise<SendResult> => {
      await persist(item.userId, null);
      dispatch(setItem(null));
      dispatch(startSharing(report));
      return { status: "sent", report };
    };

    dispatch(setSending(true));
    try {
      if (isRetry) {
        const { data: reports } = await dispatch(
          reportsApi.endpoints.getMyReports.initiate(undefined, {
            forceRefetch: true,
            subscribe: false,
          }),
        );
        if (!reports) return { status: "pending" };
        const existing = reports.find((report) => isSameReport(item, report));
        if (existing) return await finish(existing);
      }

      if (Date.now() - item.confirmedAt > ASK_AFTER_MS) {
        dispatch(askForConfirmation());
        return { status: "pending" };
      }

      const { data, error } = await dispatch(
        reportsApi.endpoints.createReport.initiate(item.payload),
      );
      if (data) return await finish(data);

      const status = getStatus(error);
      const refused =
        typeof status === "number" &&
        status >= 400 &&
        status < 500 &&
        ![401, 408, 429].includes(status);
      if (!refused) return { status: "pending" };

      const message = getErrorMessage(error);
      dispatch(setRejection(message));
      return { status: "rejected", message };
    } finally {
      dispatch(setSending(false));
    }
  };

/** Sends a new report. It is stored first, so it survives a crash. */
export const submitReport =
  (payload: CreateReportPayload): Thunk<Promise<SendResult>> =>
  async (dispatch, getState) => {
    const userId = getState().auth.user?.id ?? "";
    const now = Date.now();
    const item = { userId, payload, createdAt: now, confirmedAt: now };
    dispatch(setItem(item));
    dispatch(setSending(true));
    await persist(userId, item);
    return dispatch(send(item, false));
  };

export const retryPendingReport =
  (): Thunk<Promise<SendResult>> => async (dispatch, getState) => {
    const { item, sending } = getState().pendingReport;
    if (!item || sending) return { status: "pending" };
    return dispatch(send(item, true));
  };

/** The user says an old report is still true. */
export const confirmPendingReport =
  (): Thunk<Promise<SendResult>> => async (dispatch, getState) => {
    const { item } = getState().pendingReport;
    if (!item) return { status: "pending" };
    const confirmed = { ...item, confirmedAt: Date.now() };
    dispatch(setItem(confirmed));
    await persist(item.userId, confirmed);
    return dispatch(retryPendingReport());
  };

export const discardPendingReport =
  (): Thunk<Promise<void>> => async (dispatch, getState) => {
    const { item } = getState().pendingReport;
    if (!item) return;
    dispatch(setItem(null));
    await persist(item.userId, null);
  };

export const loadPendingReport =
  (userId: string): Thunk<Promise<void>> =>
  async (dispatch, getState) => {
    try {
      const stored = await AsyncStorage.getItem(storageKey(userId));
      if (stored && !getState().pendingReport.item) {
        dispatch(setItem(JSON.parse(stored) as PendingReport));
      }
    } catch (error) {
      console.warn("Could not read the pending report", error);
    }
  };
