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
    getReports: builder.query({
      query: () => `/reports`,
      providesTags: ["Report"],
    }),
  }),
  overrideExisting: true,
});

export const { useCreateReportMutation, useGetReportsQuery } = createReportApi;
