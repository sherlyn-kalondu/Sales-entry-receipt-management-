import { apiClient } from "./client";

export const fetchProducts = async () => {
  const response = await apiClient.get("/products/");
  return response.data.results || [];
};

export const searchProducts = async (query) => {
  const response = await apiClient.get("/products/search/", { params: { q: query } });
  return response.data.results || [];
};

export const createProduct = async (payload) => {
  const response = await apiClient.post("/products/", payload);
  return response.data;
};

export const fetchCategories = async () => {
  const response = await apiClient.get("/categories/");
  return response.data.results || response.data || [];
};

export const fetchTaxRates = async () => {
  const response = await apiClient.get("/tax-rates/");
  return response.data.results || response.data || [];
};
