import { colors } from "@/constants/colors";
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import * as SecureStore from "expo-secure-store";
import { Appearance } from "react-native";

export type ThemeMode = "light" | "dark";
export interface Theme {
  text: string;
  bgColor: string;
  card: string;
  primary: string;
  tabIconDefault: string;
  tabIconSelected: string;
  input: string;
  borderColor: string;
}
export interface ThemeState {
  mode: ThemeMode;
  themeColors: Theme;
  loading: boolean;
}

export const loadTheme = createAsyncThunk<ThemeMode>("theme/load", async () => {
  const savedMode = await SecureStore.getItemAsync("themeMode");
  if (savedMode === "light" || savedMode === "dark") return savedMode;
  return (Appearance.getColorScheme() as ThemeMode) || "light";
});

export const saveTheme = createAsyncThunk<ThemeMode, ThemeMode>(
  "theme/save",
  async (mode) => {
    await SecureStore.setItemAsync("themeMode", mode);
    return mode;
  },
);

const initialMode = (Appearance.getColorScheme() as ThemeMode) || "light";

const initialState: ThemeState = {
  mode: initialMode,
  themeColors: initialMode === "dark" ? colors.dark : colors.light,
  loading: true,
};

const themeSlice = createSlice({
  name: "theme",
  initialState,
  reducers: {
    setThemeFromSystem: (state, action: PayloadAction<ThemeMode>) => {
      state.mode = action.payload;
      state.themeColors =
        action.payload === "dark" ? colors.dark : colors.light;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadTheme.fulfilled, (state, action) => {
        state.mode = action.payload;
        state.themeColors =
          action.payload === "dark" ? colors.dark : colors.light;
        state.loading = false;
      })
      .addCase(saveTheme.fulfilled, (state, action) => {
        state.mode = action.payload;
        state.themeColors =
          action.payload === "dark" ? colors.dark : colors.light;
      });
  },
});

export const { setThemeFromSystem } = themeSlice.actions;
export default themeSlice.reducer;
