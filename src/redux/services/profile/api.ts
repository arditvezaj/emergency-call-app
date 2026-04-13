import { apiSlice } from "@/redux/services/api-slice";

export const api = apiSlice.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    getProfile: builder.query({
      query: () => ({
        url: `/UserProfileApi/GetProfile`,
      }),
      providesTags: ["Profile"],
    }),
    updateProfile: builder.mutation({
      query: (profilePicture) => ({
        url: `/UserProfileApi/UpdateProfile`,
        method: "PUT",
        body: profilePicture,
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }),
      invalidatesTags: ["Profile"],
    }),
    changePassword: builder.mutation({
      query: (newItem) => ({
        url: `/UserProfileApi/ChangePassword`,
        method: "PUT",
        body: newItem,
      }),
      invalidatesTags: ["Profile"],
    }),
  }),
});

export const {
  useGetProfileQuery,
  useUpdateProfileMutation,
  useChangePasswordMutation,
} = api;
