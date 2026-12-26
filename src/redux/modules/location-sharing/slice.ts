import type { Report } from "@/constants/types";
import { hasLocation, UNKNOWN_ADDRESS, type Fix } from "@/utils/location";
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { logoutAuth } from "../auth/slice";

export interface SharedReport {
  id: string;
  /** What the center knows now. */
  position: Fix;
  /** The user described the place, which says more than a street name. */
  keepAddress: boolean;
}

interface LocationSharingState {
  report: SharedReport | null;
  /** The phone does not allow the app to use the location. */
  blocked: boolean;
}

const initialState: LocationSharingState = { report: null, blocked: false };

const slice = createSlice({
  name: "locationSharing",
  initialState,
  reducers: {
    startSharing: (state, { payload }: PayloadAction<Report>) => {
      const known = hasLocation(payload);
      state.blocked = false;
      state.report = {
        id: payload.id,
        position: {
          latitude: Number(payload.latitude),
          longitude: Number(payload.longitude),
          accuracy: payload.locationAccuracy,
        },
        keepAddress: !known && payload.locationAddress !== UNKNOWN_ADDRESS,
      };
    },
    stopSharing: (state) => {
      state.report = null;
      state.blocked = false;
    },
    sharingBlocked: (state) => {
      state.report = null;
      state.blocked = true;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(logoutAuth, () => initialState);
  },
});

export const { startSharing, stopSharing, sharingBlocked } = slice.actions;
export default slice.reducer;
