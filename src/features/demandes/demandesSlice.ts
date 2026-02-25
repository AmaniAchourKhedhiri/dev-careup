import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchDemandes, fetchDemandeById, createDemandeApi, Demande } from "./demandesApi";

type State = {
  list: Demande[];
  loading: boolean;
  error: string | null;

  detail: Demande | null;
  detailLoading: boolean;
  detailError: string | null;

  creating: boolean;
  createError: string | null;
};

const init: State = {
  list: [],
  loading: false,
  error: null,
  detail: null,
  detailLoading: false,
  detailError: null,
  creating: false,
  createError: null,
};

export const loadDemandes = createAsyncThunk("demandes/list", async (_, thunkApi) => {
  try {
    return await fetchDemandes();
  } catch (e: any) {
    return thunkApi.rejectWithValue(e?.response?.data?.message || e?.message || "Erreur");
  }
});

export const loadDemandeById = createAsyncThunk("demandes/byId", async (id: string, thunkApi) => {
  try {
    return await fetchDemandeById(id);
  } catch (e: any) {
    return thunkApi.rejectWithValue(e?.response?.data?.message || e?.message || "Erreur");
  }
});

export const createDemande = createAsyncThunk("demandes/create", async (payload: Record<string, any>, thunkApi) => {
  try {
    return await createDemandeApi(payload);
  } catch (e: any) {
    return thunkApi.rejectWithValue(e?.response?.data?.message || e?.message || "Erreur");
  }
});

const slice = createSlice({
  name: "demandes",
  initialState: init,
  reducers: {
    clearDetail(state) {
      state.detail = null;
      state.detailError = null;
    },
    clearCreateError(state) {
      state.createError = null;
    },
  },
  extraReducers(b) {
    b.addCase(loadDemandes.pending, (s) => {
      s.loading = true;
      s.error = null;
    })
      .addCase(loadDemandes.fulfilled, (s, a) => {
        s.loading = false;
        s.list = a.payload;
      })
      .addCase(loadDemandes.rejected, (s, a) => {
        s.loading = false;
        s.error = (a.payload as string) ?? "Erreur";
      })

      .addCase(loadDemandeById.pending, (s) => {
        s.detailLoading = true;
        s.detailError = null;
      })
      .addCase(loadDemandeById.fulfilled, (s, a) => {
        s.detailLoading = false;
        s.detail = a.payload;
      })
      .addCase(loadDemandeById.rejected, (s, a) => {
        s.detailLoading = false;
        s.detailError = (a.payload as string) ?? "Erreur";
      })

      .addCase(createDemande.pending, (s) => {
        s.creating = true;
        s.createError = null;
      })
      .addCase(createDemande.fulfilled, (s) => {
        s.creating = false;
      })
      .addCase(createDemande.rejected, (s, a) => {
        s.creating = false;
        s.createError = (a.payload as string) ?? "Erreur";
      });
  },
});

export const { clearDetail, clearCreateError } = slice.actions;
export default slice.reducer;