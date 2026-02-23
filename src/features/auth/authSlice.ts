import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getToken, getUser, clearToken, clearUser } from "../../storage/secureStorage";

type AuthState = {
  token: string | null;
  user: any | null;
  bootstrapped: boolean;
};

const initialState: AuthState = { token: null, user: null, bootstrapped: false };

export const bootstrapAuth = createAsyncThunk("auth/bootstrap", async () => {
  const token = await getToken();
  const user = await getUser();
  return { token, user };
});

const slice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logoutSuccess(state) {
      state.token = null;
      state.user = null;
      clearToken();
      clearUser();
    },
    setAuth(state, action) {
      state.token = action.payload.token;
      state.user = action.payload.user;
    },
  },
  extraReducers(builder) {
    builder.addCase(bootstrapAuth.fulfilled, (state, action) => {
      state.token = action.payload.token;
      state.user = action.payload.user;
      state.bootstrapped = true;
    });
    builder.addCase(bootstrapAuth.rejected, (state) => {
      state.bootstrapped = true;
    });
  },
});

export const { logoutSuccess, setAuth } = slice.actions;
export default slice.reducer;
