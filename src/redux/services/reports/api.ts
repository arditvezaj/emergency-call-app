import { apiSlice } from "../api-slice";

export const createReportApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    createReport: builder.mutation({
      query: (reportPayload) => ({
        url: "/reports",
        method: "POST",
        body: reportPayload,
      }),
      invalidatesTags: ["Report"],
    }),
    getAllReports: builder.query({
      query: () => `/reports`,
      providesTags: ["Report"],
    }),
    getMyReports: builder.query({
      query: () => `/reports/my`,
      providesTags: ["Report"],
    }),
  }),
  overrideExisting: true,
});

export const {
  useCreateReportMutation,
  useGetAllReportsQuery,
  useGetMyReportsQuery,
} = createReportApi;
