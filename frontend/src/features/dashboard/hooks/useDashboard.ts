import {
  useCallback,
  useEffect,
  useState,
} from "react";

import {
  fetchDashboardStats,
} from "../services/dashboard.service";

import type {
  DashboardStats,
} from "../types/dashboard.types";

/* ==========================================
 * useDashboard
 * ========================================== */

export default function useDashboard() {

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState<string | null>(null);

  const [stats, setStats] =
    useState<DashboardStats | null>(
      null
    );

  /* ==========================================
   * Load Dashboard
   * ========================================== */

  const loadDashboard =
    useCallback(async () => {

      setLoading(true);

      setError(null);

      try {

        const response =
          await fetchDashboardStats();

        setStats(response);

      } catch {

        setError(
          "Gagal mengambil data dashboard."
        );

      } finally {

        setLoading(false);

      }

    }, []);

  /* ==========================================
   * Initial Load
   * ========================================== */

  useEffect(() => {

    loadDashboard();

  }, [loadDashboard]);

  /* ==========================================
   * Auto Refresh Listener
   * ========================================== */

  useEffect(() => {
    const handleRefresh = () => {
      loadDashboard();
    };

    window.addEventListener("dashboard-refresh", handleRefresh);

    return () => {
      window.removeEventListener("dashboard-refresh", handleRefresh);
    };
  }, [loadDashboard]);

  return {

    loading,

    error,

    stats,

    refresh:
      loadDashboard,

  };

}