import { apiClient } from "./client";

export const searchCustomers = async (query) => {
  const response = await apiClient.get("/customers/search/", { params: { q: query } });
  return response.data.results || [];
};

