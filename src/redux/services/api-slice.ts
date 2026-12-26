import {
  BaseQueryApi,
  BaseQueryFn,
  createApi,
  FetchArgs,
  fetchBaseQuery,
  FetchBaseQueryError,
} from "@reduxjs/toolkit/query/react";
import * as SecureStore from "expo-secure-store";
import { Platform } from "react-native";
import { logoutAuth } from "../modules/auth/slice";

export const ACCESS_KEY = "access_token";
export const REFRESH_KEY = "refresh_token";

// Android emulators reach the computer through 10.0.2.2
const developmentUrl =
  Platform.OS === "android"
    ? "http://10.0.2.2:4321/api"
    : "http://localhost:4321/api";

export const baseUrl = process.env.EXPO_PUBLIC_API_URL || developmentUrl;

const baseQuery = fetchBaseQuery({
  baseUrl,
  timeout: 20_000,
  prepareHeaders: async (headers) => {
    headers.set("accept", "*/*");
    const token = await SecureStore.getItemAsync(ACCESS_KEY);
    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    }
    return headers;
  },
});

export const clearStoredSession = async () => {
  await SecureStore.deleteItemAsync(ACCESS_KEY);
  await SecureStore.deleteItemAsync(REFRESH_KEY);
  await SecureStore.deleteItemAsync("user");
};

type RefreshResult = { ok: true } | { ok: false; error: FetchBaseQueryError };

const SESSION_EXPIRED: FetchBaseQueryError = {
  status: 401,
  data: { message: "Session expired. Please log in again." },
};

const refreshSession = async (
  api: BaseQueryApi,
  extraOptions: object,
): Promise<RefreshResult> => {
  const refreshToken = await SecureStore.getItemAsync(REFRESH_KEY);
  if (!refreshToken) return { ok: false, error: SESSION_EXPIRED };

  const { data, error } = await baseQuery(
    {
      url: "/auth/refresh",
      method: "POST",
      body: { refresh_token: refreshToken },
    },
    // Several requests wait for this one, so it must not stop with the first
    { ...api, signal: new AbortController().signal },
    extraOptions,
  );
  if (error) return { ok: false, error };

  // The user logged out in the meantime: do not bring the session back
  if ((await SecureStore.getItemAsync(REFRESH_KEY)) !== refreshToken) {
    return { ok: false, error: SESSION_EXPIRED };
  }

  const tokens = data as { access_token: string; refresh_token: string };
  await SecureStore.setItemAsync(ACCESS_KEY, tokens.access_token);
  await SecureStore.setItemAsync(REFRESH_KEY, tokens.refresh_token);
  return { ok: true };
};

// Refresh tokens work once, so requests that fail together share one refresh
let refreshing: Promise<RefreshResult> | null = null;

const PUBLIC_PATHS = ["/auth/login", "/auth/register"];

export const baseQueryWithReauth: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  const url = typeof args === "string" ? args : args.url;
  const tokenBefore = await SecureStore.getItemAsync(ACCESS_KEY);
  const result = await baseQuery(args, api, extraOptions);

  if (result.error?.status !== 401 || PUBLIC_PATHS.includes(url)) {
    return result;
  }

  // Another request may have refreshed the session while this one was running
  const tokenNow = await SecureStore.getItemAsync(ACCESS_KEY);
  if (!tokenNow || tokenNow === tokenBefore) {
    refreshing ??= refreshSession(api, extraOptions).finally(() => {
      refreshing = null;
    });
    const refreshed = await refreshing;

    if (!refreshed.ok) {
      // Only the server may end a session; an outage must not log anyone out
      if (refreshed.error.status === 401) {
        await clearStoredSession();
        api.dispatch(logoutAuth());
      }
      return { error: refreshed.error };
    }
  }

  return baseQuery(args, api, extraOptions);
};

export const apiSlice = createApi({
  baseQuery: baseQueryWithReauth,
  tagTypes: [
    "Auth",
    "Users",
    "Report",
    "Profile",
    "Contacts",
    "Notifications",
  ],
  endpoints: () => ({}),
});
