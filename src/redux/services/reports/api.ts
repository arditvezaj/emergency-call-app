import { apiSlice } from "../api-slice";
import { StationType } from "@/constants/emergencyTypes";

export type CreateReportPayload = {
  emergencyType: string;
  stationType: StationType;
  centerType: StationType;
  latitude: number;
  longitude: number;
  locationAddress: string;
  details: string;
  centerId?: string | null;
};

export const createReportApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    createReport: builder.mutation<unknown, CreateReportPayload>({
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
