import axios from "axios";
import { API } from "./endpoints";
import { getToken } from "../storage/secureStorage";
import { store } from "../app/store";
import { logout } from "../features/auth/authSlice";

export const api = axios.create({
  baseURL: API.BASE_URL,
  timeout: 10000,
  headers: { "Content-Type": "application/json" },
});

api.interceptors.request.use(async (config) => {
  const token = await getToken();

  if (token) {
    config.headers = config.headers ?? {};
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

api.interceptors.response.use(
  (res) => res,
  async (err) => {
    if (err?.response?.status === 401) {
      store.dispatch(logout());
    }

    throw err; // ✅ بدل Promise.reject
  }
);