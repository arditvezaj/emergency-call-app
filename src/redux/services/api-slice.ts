import {
  BaseQueryFn,
  createApi,
  FetchArgs,
  fetchBaseQuery,
  FetchBaseQueryError,
} from "@reduxjs/toolkit/query/react";
import * as SecureStore from "expo-secure-store";
import { logoutAuth } from "../modules/auth/slice";

export const ACCESS_KEY = "access_token";
export const REFRESH_KEY = "refresh_token";

export const baseUrl = "http://10.0.2.2:4321/api";

const baseQuery = fetchBaseQuery({
  baseUrl,
  prepareHeaders: async (headers) => {
    headers.set("accept", "*/*");
    const token = await SecureStore.getItemAsync(ACCESS_KEY);
    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    }
    return headers;
  },
});

let isRefreshing = false;
let refreshQueue: Array<(token: string | null) => void> = [];

const flushQueue = (token: string | null) => {
  refreshQueue.forEach((cb) => cb(token));
  refreshQueue = [];
};

export const baseQueryWithReauth: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  // If a refresh is already in progress, queue this request until it resolves
  if (isRefreshing) {
    const newToken = await new Promise<string | null>((resolve) => {
      refreshQueue.push(resolve);
    });

    if (!newToken) {
      return {
        error: {
          status: 401,
          data: { message: "Session expired. Please log in again." },
        } as FetchBaseQueryError,
      };
    }

    const retryArgs =
      typeof args === "string"
        ? args
        : {
            ...args,
            headers: {
              ...(args.headers ?? {}),
              Authorization: `Bearer ${newToken}`,
            },
          };

    return baseQuery(retryArgs, api, extraOptions);
  }

  let result = await baseQuery(args, api, extraOptions);

  if (result.error?.status === 401) {
    isRefreshing = true;

    try {
      const refreshToken = await SecureStore.getItemAsync(REFRESH_KEY);

      if (!refreshToken) throw new Error("No refresh token available");

      const refreshResult = await baseQuery(
        {
          url: "/auth/refresh",
          method: "POST",
          body: { refresh_token: refreshToken },
        },
        api,
        extraOptions,
      );

      if (refreshResult.data) {
        const { access_token, refresh_token } = refreshResult.data as {
          access_token: string;
          refresh_token: string;
        };

        await SecureStore.setItemAsync(ACCESS_KEY, access_token);
        await SecureStore.setItemAsync(REFRESH_KEY, refresh_token);

        flushQueue(access_token);

        // Retry the original request with the new token
        result = await baseQuery(args, api, extraOptions);
      } else {
        await SecureStore.deleteItemAsync(ACCESS_KEY);
        await SecureStore.deleteItemAsync(REFRESH_KEY);
        await SecureStore.deleteItemAsync("user");
        flushQueue(null);
        api.dispatch(logoutAuth());
      }
    } catch {
      await SecureStore.deleteItemAsync(ACCESS_KEY);
      await SecureStore.deleteItemAsync(REFRESH_KEY);
      await SecureStore.deleteItemAsync("user");
      flushQueue(null);
      api.dispatch(logoutAuth());
    } finally {
      isRefreshing = false;
    }
  }

  return result;
};

export const apiSlice = createApi({
  baseQuery: baseQueryWithReauth,
  tagTypes: ["Auth", "Users", "Report", "Profile", "Contacts"],
  endpoints: () => ({}),
});
