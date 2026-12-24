import NetInfo from "@react-native-community/netinfo";
import { configureStore } from "@reduxjs/toolkit";
import { setupListeners } from "@reduxjs/toolkit/query";
import { AppState } from "react-native";
import authReducer from "./modules/auth/slice";
import locationSharingReducer from "./modules/location-sharing/slice";
import pendingReportReducer from "./modules/pending-report/slice";
import themeReducer from "./modules/theme/slice";
import { apiSlice } from "./services/api-slice";
import storageReducer from "./services/storage/api";

export const store = configureStore({
  reducer: {
    [apiSlice.reducerPath]: apiSlice.reducer,
    auth: authReducer,
    theme: themeReducer,
    locationSharing: locationSharingReducer,
    pendingReport: pendingReportReducer,
    storage: storageReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // Ignore these action types
        ignoredActions: [
          "api/executeQuery/fulfilled",
          "api/executeQuery/Refused",
        ],
        // Ignore these field paths in all actions
        ignoredActionPaths: [
          "meta.arg",
          "payload.timestamp",
          "meta.baseQueryMeta.request",
          "meta.baseQueryMeta.response",
        ],
        // Ignore these paths in the state
        ignoredPaths: ["api.queries"],
      },
    }).concat(apiSlice.middleware),
  devTools: true,
});

// Polling pauses in the background and continues when the app is back
setupListeners(
  store.dispatch,
  (dispatch, { onFocus, onFocusLost, onOnline, onOffline }) => {
    const appState = AppState.addEventListener("change", (state) => {
      dispatch(state === "active" ? onFocus() : onFocusLost());
    });
    const unsubscribeNetwork = NetInfo.addEventListener(({ isConnected }) => {
      dispatch(isConnected === false ? onOffline() : onOnline());
    });
    return () => {
      appState.remove();
      unsubscribeNetwork();
    };
  },
);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
