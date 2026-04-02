// src/services/reports/createReportApi.ts
import { baseApi } from "../api-slice";

export const createReportApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    createReport: builder.mutation({
      query: (reportPayload) => ({
        url: "/reports",
        method: "POST",
        body: reportPayload,
      }),
      // Tells the cache that 'Report' data is now stale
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
