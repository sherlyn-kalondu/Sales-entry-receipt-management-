import { apiClient, setApiToken } from "./client";

export const loginUser = async (payload) => {
  const response = await apiClient.post("/auth/login/", payload);
  setApiToken(response.data.token);
  return response.data.user;
};

export const fetchCurrentUser = async () => {
  const response = await apiClient.get("/auth/me/");
  return response.data;
};

export const logoutUser = async () => {
  await apiClient.post("/auth/logout/");
  setApiToken(null);
};
