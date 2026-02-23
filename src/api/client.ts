import axios from "axios";
import { getToken } from "../storage/secureStorage";
import { store } from "../app/store";
import { logoutSuccess } from "../features/auth/authSlice";

export const api = axios.create({
  baseURL: "https://api.careup.tn",
  timeout: 10000,
  headers: { "Content-Type": "application/json" },
});

api.interceptors.request.use(async (config) => {
  const token = await getToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (res) => res,
  async (error) => {
    if (error?.response?.status === 401) {
      store.dispatch(logoutSuccess());
    }
    return Promise.reject(error);
  }
);
