import { apiClient } from "./client";

export const fetchUsers = async () => {
  const response = await apiClient.get("/auth/users/");
  return response.data.results || [];
};

export const createUser = async (payload) => {
  const response = await apiClient.post("/auth/users/", payload);
  return response.data;
};

export const updateUser = async (userId, payload) => {
  const response = await apiClient.patch(`/auth/users/${userId}/`, payload);
  return response.data;
};
