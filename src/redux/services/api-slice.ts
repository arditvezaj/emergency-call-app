// src/services/baseApi.ts
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

// Use your machine's IP for Expo development
const BASE_URL = "http://10.0.2.2:4321";

export const baseApi = createApi({
  baseQuery: fetchBaseQuery({ baseUrl: BASE_URL }),
  tagTypes: ["Report", "User"], // Define all your entity types here
  endpoints: (builder) => ({}), // Start with an empty object
});
