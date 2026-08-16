import {
  getDashboardStats,
} from "../../../api";

export async function fetchDashboardStats() {
  return getDashboardStats();
}