import { createSlice, PayloadAction } from "@reduxjs/toolkit";

type AuthState = {
  token: string | null;
  user: any | null;
  bootstrapping: boolean;
};

const initialState: AuthState = {
  token: null,
  user: null,
  bootstrapping: true,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setSession(state, action: PayloadAction<{ token: string; user: any }>) {
      state.token = action.payload.token;
      state.user = action.payload.user;
      state.bootstrapping = false;
    },
    logout(state) {
      state.token = null;
      state.user = null;
      state.bootstrapping = false;
    },
    setBootstrapping(state, action: PayloadAction<boolean>) {
      state.bootstrapping = action.payload;
    },
  },
});

export const { setSession, logout, setBootstrapping } = authSlice.actions;
export default authSlice.reducer;