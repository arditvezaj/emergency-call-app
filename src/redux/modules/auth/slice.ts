import { UserPayload } from "@/constants/types";
import { RootState } from "@/redux/store";
import { createSlice } from "@reduxjs/toolkit";

interface Props {
  user: UserPayload | null;
  roles: string[];
  isAuthenticated: boolean;
  isLogout: boolean;
  loading: boolean;
  error: string | null;
  success: boolean;
  encryptedUserData: string;
}

const initialState: Props = {
  user: null,
  roles: [],
  isAuthenticated: false,
  isLogout: false,
  loading: false,
  error: null,
  success: false,
  encryptedUserData: "",
};

const slice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setUser: (state, action) => {
      state.user = action.payload;
    },
    setRoles: (state, action) => {
      state.roles = action.payload;
    },
    loginAuth: (state, action) => {
      const { user } = action.payload;
      state.user = user;
      state.isAuthenticated = true;
      state.isLogout = false;
    },
    logoutAuth: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      state.isLogout = true;
    },
    setIsAuthenticated(state, action) {
      state.isAuthenticated = action.payload;
    },
    setEncryptedPersonalNumber(state, action) {
      state.encryptedUserData = action.payload;
    },
  },
});

export const {
  setUser,
  setRoles,
  loginAuth,
  logoutAuth,
  setIsAuthenticated,
  setEncryptedPersonalNumber,
} = slice.actions;

export default slice.reducer;

export const selectCurrentUser = (state: RootState) => state.auth.user;
export const selectIsAuthenticated = (state: RootState) =>
  state.auth.isAuthenticated;
export const selectIsLogout = (state: RootState) => state.auth.isLogout;
