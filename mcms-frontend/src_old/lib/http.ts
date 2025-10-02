import axios from "axios";
import { ENV } from "../config/env";

export const http = axios.create({ baseURL: ENV.API_BASE_URL });

http.interceptors.request.use((config) => {
  const token = localStorage.getItem(ENV.JWT_STORAGE_KEY);
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});
