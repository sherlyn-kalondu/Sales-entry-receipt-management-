import axios from "axios";

const token = window.localStorage.getItem("authToken");

export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:8000/api/v1",
  headers: {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Token ${token}` } : {}),
  },
});

export const setApiToken = (authToken) => {
  if (authToken) {
    apiClient.defaults.headers.Authorization = `Token ${authToken}`;
    window.localStorage.setItem("authToken", authToken);
    return;
  }
  delete apiClient.defaults.headers.Authorization;
  window.localStorage.removeItem("authToken");
};
