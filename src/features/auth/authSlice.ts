import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { clearAuth, getToken, getUser } from "../../storage/secureStorage";
import { loginApi } from "./authApi";

export type AuthUser = {
  id?: string | number;
  name?: string;
  email?: string;
  role?: "patient" | "professional";
  phone?: string;
  governorate?: string;
  delegation?: string;
  profession?: string;
};

type AuthState = {
  bootstrapped: boolean;
  token: string | null;
  user: AuthUser | null;
  loading: boolean;
  error: string | null;
};

const initialState: AuthState = {
  bootstrapped: false,
  token: null,
  user: null,
  loading: false,
  error: null,
};

export const bootstrapAuth = createAsyncThunk("auth/bootstrap", async () => {
  const [token, user] = await Promise.all([getToken(), getUser()]);
  return { token, user };
});

export const loginThunk = createAsyncThunk(
  "auth/login",
  async (payload: { email: string; password: string }, thunkApi) => {
    try {
      const { token, user } = await loginApi(payload);
      return { token, user };
    } catch (e: any) {
      const msg = e?.response?.data?.message || e?.message || "Erreur connexion";
      return thunkApi.rejectWithValue(String(msg));
    }
  }
);

export const logout = createAsyncThunk("auth/logout", async () => {
  await clearAuth();
  return true;
});

const slice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    // si tu veux l’utiliser manuellement
    setAuth(state, action: PayloadAction<{ token: string; user: AuthUser }>) {
      state.token = action.payload.token;
      state.user = action.payload.user;
    },
  },
  extraReducers: (b) => {
    b.addCase(bootstrapAuth.fulfilled, (s, a) => {
      s.bootstrapped = true;
      s.token = a.payload.token ?? null;
      s.user = a.payload.user ?? null;
    });
    b.addCase(bootstrapAuth.rejected, (s) => {
      s.bootstrapped = true;
      s.token = null;
      s.user = null;
    });

    b.addCase(loginThunk.pending, (s) => {
      s.loading = true;
      s.error = null;
    });
    b.addCase(loginThunk.fulfilled, (s, a) => {
      s.loading = false;
      s.token = a.payload.token;
      s.user = a.payload.user;
    });
    b.addCase(loginThunk.rejected, (s, a) => {
      s.loading = false;
      s.error = (a.payload as string) ?? "Erreur connexion";
    });

    b.addCase(logout.fulfilled, (s) => {
      s.token = null;
      s.user = null;
      s.loading = false;
      s.error = null;
    });
  },
});

export const { setAuth } = slice.actions;
export default slice.reducer;