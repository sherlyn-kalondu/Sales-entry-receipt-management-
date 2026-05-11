import { apiClient } from "./client";

export const fetchReturns = async () => {
  const response = await apiClient.get("/returns/");
  return response.data;
};

export const createReturn = async (payload) => {
  const response = await apiClient.post("/returns/", payload);
  return response.data;
};

