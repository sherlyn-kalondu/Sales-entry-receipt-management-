import { apiClient } from "./client";

export const fetchAuditLogs = async () => {
  const response = await apiClient.get("/audit-logs/");
  return response.data.results || [];
};
