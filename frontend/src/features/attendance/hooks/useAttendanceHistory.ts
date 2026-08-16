import { useCallback, useEffect, useMemo, useState } from "react";

import { getInvitations } from "../../../api/invitations.api";
import type { Invitation } from "../../invitations/types/invitation.types";

export type AttendanceFilter = "Semua" | "Hadir" | "Menunggu" | "Ditolak";

export default function useAttendanceHistory() {
  const [invitations, setInvitations] = useState<Invitation[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<AttendanceFilter>("Semua");

  const load = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getInvitations();
      setInvitations(data);
    } catch {
      setError("Gagal memuat riwayat kehadiran.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const filtered = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    return invitations.filter((item) => {
      const matchSearch =
        !keyword ||
        item.studentName.toLowerCase().includes(keyword) ||
        item.guardianName.toLowerCase().includes(keyword);

      const matchFilter = filter === "Semua" || item.attendance === filter;

      return matchSearch && matchFilter;
    });
  }, [invitations, search, filter]);

  return {
    invitations: filtered,
    loading,
    error,
    refresh: load,
    search,
    setSearch,
    filter,
    setFilter,
  };
}
