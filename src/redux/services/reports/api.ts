import type { Report, ReportDetails, Severity } from "@/constants/types";
import { apiSlice } from "../api-slice";

export type CreateReportPayload = {
  emergencyType: string;
  latitude: number;
  longitude: number;
  locationAccuracy?: number;
  locationAddress: string;
  details: string;
  severity?: Severity;
};

export type UpdateLocationPayload = {
  id: string;
  latitude: number;
  longitude: number;
  locationAccuracy?: number;
  locationAddress?: string;
};

type Wrapped<T> = { data: T };

export const reportsApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    createReport: builder.mutation<Report, CreateReportPayload>({
      query: (body) => ({
        url: "/reports",
        method: "POST",
        body,
        timeout: 15_000,
      }),
      transformResponse: (response: Wrapped<Report>) => response.data,
      invalidatesTags: ["Report"],
    }),
    getMyReports: builder.query<Report[], void>({
      query: () => ({ url: "/reports/my", timeout: 10_000 }),
      transformResponse: (response: Wrapped<Report[]>) => response.data,
      providesTags: ["Report"],
    }),
    getReport: builder.query<ReportDetails, string>({
      query: (id) => `/reports/${id}`,
      transformResponse: (response: Wrapped<ReportDetails>) => response.data,
      providesTags: ["Report"],
    }),
    updateLocation: builder.mutation<Report, UpdateLocationPayload>({
      query: ({ id, ...body }) => ({
        url: `/reports/${id}/location`,
        method: "PATCH",
        body,
      }),
      transformResponse: (response: Wrapped<Report>) => response.data,
      invalidatesTags: ["Report"],
    }),
    cancelReport: builder.mutation<Report, string>({
      query: (id) => ({ url: `/reports/${id}/cancel`, method: "PATCH" }),
      transformResponse: (response: Wrapped<Report>) => response.data,
      // Also after a 409: the status is not what this phone thought
      invalidatesTags: ["Report"],
    }),
  }),
  overrideExisting: true,
});

export const {
  useGetMyReportsQuery,
  useGetReportQuery,
  useCancelReportMutation,
} = reportsApi;
