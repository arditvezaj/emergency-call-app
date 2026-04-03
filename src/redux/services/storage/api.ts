import { UserPayload } from "@/constants/types";
import { loginAuth, logoutAuth } from "@/redux/modules/auth/slice";
import { ACCESS_KEY, REFRESH_KEY, apiSlice } from "@/redux/services/api-slice";
import * as SecureStore from "expo-secure-store";

type AuthData = {
  access_token: string;
  user: UserPayload;
} | null;

const safeJsonParse = <T>(value: string | null): T | null => {
  if (!value) return null;
  try {
    return JSON.parse(value) as T;
  } catch {
    return null;
  }
};

export const storageApi = apiSlice.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    getUserFromStorage: builder.query<AuthData, void>({
      queryFn: async () => {
        const accessToken = await SecureStore.getItemAsync(ACCESS_KEY);

        if (!accessToken) return { data: null };

        const userData = await SecureStore.getItemAsync("user");
        const parsedUser = safeJsonParse<UserPayload>(userData);

        if (!parsedUser) {
          await SecureStore.deleteItemAsync(ACCESS_KEY);
          return { data: null };
        }

        return { data: { access_token: accessToken, user: parsedUser } };
      },
      providesTags: ["Auth"],

      onQueryStarted: async (_, { queryFulfilled, dispatch }) => {
        try {
          const { data } = await queryFulfilled;
          if (data) {
            dispatch(loginAuth({ user: data.user }));
          } else {
            dispatch(logoutAuth());
          }
        } catch {
          dispatch(logoutAuth());
        }
      },
    }),

    logout: builder.mutation<boolean, void>({
      queryFn: async () => {
        try {
          await SecureStore.deleteItemAsync(ACCESS_KEY);
          await SecureStore.deleteItemAsync(REFRESH_KEY);
          await SecureStore.deleteItemAsync("user");
          return { data: true };
        } catch (e: any) {
          return { error: e };
        }
      },
      invalidatesTags: ["Auth"],

      onQueryStarted: async (_, { dispatch }) => {
        dispatch(logoutAuth());
      },
    }),
  }),
});

export const { useGetUserFromStorageQuery, useLogoutMutation } = storageApi;
export default storageApi.reducer;
