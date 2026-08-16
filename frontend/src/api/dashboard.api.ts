import api from "./api";

import type {
  DashboardStats,
} from "../features/dashboard/types/dashboard.types";

export async function getDashboardStats() {
  const { data } =
    await api.get<DashboardStats>(
      "/dashboard"
    );

  return data;
}