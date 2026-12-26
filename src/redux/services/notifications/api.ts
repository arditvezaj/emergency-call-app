import type { AppNotification } from "@/constants/types";
import { apiSlice } from "../api-slice";

export const notificationsApi = apiSlice.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    getNotifications: builder.query<AppNotification[], void>({
      query: () => "/notifications",
      transformResponse: (response: { data: AppNotification[] }) =>
        response.data,
      providesTags: ["Notifications"],
    }),
    getUnreadCount: builder.query<number, void>({
      query: () => "/notifications/unread-count",
      transformResponse: (response: { data: { count: number } }) =>
        response.data.count,
      providesTags: ["Notifications"],
    }),
    markRead: builder.mutation<unknown, string>({
      query: (id) => ({ url: `/notifications/${id}/read`, method: "PATCH" }),
      invalidatesTags: ["Notifications"],
    }),
    markAllRead: builder.mutation<unknown, void>({
      query: () => ({ url: "/notifications/read-all", method: "PATCH" }),
      invalidatesTags: ["Notifications"],
    }),
    savePushToken: builder.mutation<
      unknown,
      { token: string; language: string }
    >({
      query: (body) => ({
        url: "/notifications/push-token",
        method: "POST",
        body,
      }),
    }),
    removePushToken: builder.mutation<unknown, string>({
      query: (token) => ({
        url: "/notifications/push-token",
        method: "DELETE",
        body: { token },
      }),
    }),
  }),
});

export const {
  useGetNotificationsQuery,
  useGetUnreadCountQuery,
  useMarkReadMutation,
  useMarkAllReadMutation,
  useSavePushTokenMutation,
  useRemovePushTokenMutation,
} = notificationsApi;
