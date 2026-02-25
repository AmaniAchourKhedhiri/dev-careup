import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { mapApiError } from "../../api/errors";
import { getServiceTypeDetail, getServiceTypes } from "./servicesApi";
import { ServiceType } from "./servicesApi";

type ServicesState = {
  list: ServiceType[];
  selected: any | null;
  loadingList: boolean;
  loadingDetail: boolean;
  error: string | null;
};

const initialState: ServicesState = {
  list: [],
  selected: null,
  loadingList: false,
  loadingDetail: false,
  error: null,
};

export const fetchServiceTypes = createAsyncThunk("services/fetchTypes", async (_, thunkApi) => {
  try {
    const data = await getServiceTypes();
    return data;
  } catch (e) {
    return thunkApi.rejectWithValue(mapApiError(e).message);
  }
});

export const fetchServiceDetail = createAsyncThunk("services/fetchDetail", async (id: string | number, thunkApi) => {
  try {
    const data = await getServiceTypeDetail(id);
    return data;
  } catch (e) {
    return thunkApi.rejectWithValue(mapApiError(e).message);
  }
});

const slice = createSlice({
  name: "services",
  initialState,
  reducers: {
    clearSelected: (s) => {
      s.selected = null;
    },
  },
  extraReducers: (b) => {
    b.addCase(fetchServiceTypes.pending, (s) => {
      s.loadingList = true;
      s.error = null;
    });
    b.addCase(fetchServiceTypes.fulfilled, (s, a) => {
      s.loadingList = false;
      s.list = Array.isArray(a.payload) ? a.payload : [];
    });
    b.addCase(fetchServiceTypes.rejected, (s, a) => {
      s.loadingList = false;
      s.error = (a.payload as string) ?? "Erreur";
    });

    b.addCase(fetchServiceDetail.pending, (s) => {
      s.loadingDetail = true;
      s.error = null;
    });
    b.addCase(fetchServiceDetail.fulfilled, (s, a) => {
      s.loadingDetail = false;
      s.selected = a.payload;
    });
    b.addCase(fetchServiceDetail.rejected, (s, a) => {
      s.loadingDetail = false;
      s.error = (a.payload as string) ?? "Erreur";
    });
  },
});

export const { clearSelected } = slice.actions;
export default slice.reducer;