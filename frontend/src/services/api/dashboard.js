import { apiClient } from "./client";

export const fetchDashboardSummary = async () => {
  const response = await apiClient.get("/reports/dashboard/");
  return response.data;
};

export const fetchDailySalesSummary = async (date) => {
  const response = await apiClient.get("/reports/daily-sales/", {
    params: { date },
  });
  return response.data;
};

