import { UserPayload } from "@/constants/types";
import { loginAuth } from "@/redux/modules/auth/slice";
import { ACCESS_KEY, REFRESH_KEY, apiSlice } from "@/redux/services/api-slice";
import * as SecureStore from "expo-secure-store";

type LoginRequest = {
  email: string;
  password: string;
  platform: "mobile";
};

type RegisterRequest = {
  fullName: string;
  email: string;
  phoneNumber: string;
  dateOfBirth?: string;
  password: string;
};

type AuthResponse = {
  access_token: string;
  refresh_token: string;
  user: UserPayload;
};

export const authApi = apiSlice.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    login: builder.mutation<AuthResponse, Omit<LoginRequest, "platform">>({
      query: (body) => ({
        url: "/auth/login",
        method: "POST",
        body: { ...body, platform: "mobile" },
      }),
      invalidatesTags: ["Auth"],
      onQueryStarted: async (_, { queryFulfilled, dispatch }) => {
        try {
          const { data } = await queryFulfilled;
          await SecureStore.setItemAsync(ACCESS_KEY, data.access_token);
          await SecureStore.setItemAsync(REFRESH_KEY, data.refresh_token);
          // Only what the app needs: the profile photo alone can be megabytes,
          // which is more than SecureStore can hold
          const { id, fullName, email, role } = data.user;
          const user: UserPayload = { id, fullName, email, role };
          await SecureStore.setItemAsync("user", JSON.stringify(user));
          dispatch(loginAuth({ user }));
        } catch {
          // The screen shows why the login failed
        }
      },
    }),

    register: builder.mutation<void, RegisterRequest>({
      query: (body) => ({
        url: "/auth/register",
        method: "POST",
        body,
      }),
    }),

    getMe: builder.query<UserPayload, void>({
      query: () => "/auth/me",
      providesTags: ["Auth"],
    }),

    logoutSession: builder.mutation<void, void>({
      query: () => ({
        url: "/auth/logout",
        method: "POST",
      }),
    }),

    deleteAccount: builder.mutation<void, void>({
      query: () => ({
        url: "/profile",
        method: "DELETE",
      }),
    }),
  }),
});

export const {
  useLoginMutation,
  useRegisterMutation,
  useGetMeQuery,
  useLogoutSessionMutation,
  useDeleteAccountMutation,
} = authApi;
