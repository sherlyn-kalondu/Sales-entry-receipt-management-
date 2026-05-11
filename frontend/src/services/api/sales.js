import { apiClient } from "./client";

export const fetchSalesHistory = async () => {
  const response = await apiClient.get("/sales/");
  return response.data;
};

export const createSale = async (payload) => {
  const response = await apiClient.post("/sales/", payload);
  return response.data;
};

export const fetchReceipt = async (saleId) => {
  const response = await apiClient.get(`/sales/${saleId}/receipt/`);
  return response.data;
};

