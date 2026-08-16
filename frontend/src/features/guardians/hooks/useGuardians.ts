import { useCallback, useEffect, useMemo, useState } from "react";

import type { Guardian } from "../types/guardian.types";
import type { GuardianFormData } from "./useGuardianForm";

import {
  getGuardians,
  createGuardian as createGuardianApi,
  updateGuardian as updateGuardianApi,
  deleteGuardian as deleteGuardianApi,
} from "../../../api";

export default function useGuardians() {
  const [guardians, setGuardians] = useState<Guardian[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");

  const loadGuardians = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getGuardians();
      setGuardians(data);
    } catch {
      setError("Gagal memuat data wali.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadGuardians();
  }, [loadGuardians]);

  const refresh = useCallback(() => {
    loadGuardians();
  }, [loadGuardians]);

  const createGuardian = async (form: GuardianFormData) => {
    const guardian = await createGuardianApi(form);
    setGuardians((prev) => [guardian, ...prev]);
    return guardian;
  };

  const updateGuardian = async (id: string, form: GuardianFormData) => {
    const guardian = await updateGuardianApi(id, form);
    setGuardians((prev) => prev.map((item) => (item.id === id ? guardian : item)));
    return guardian;
  };

  const deleteGuardian = async (id: string) => {
    await deleteGuardianApi(id);
    setGuardians((prev) => prev.filter((item) => item.id !== id));
  };

  const filteredGuardians = useMemo(() => {
    const keyword = search.trim().toLowerCase();
    if (!keyword) return guardians;

    return guardians.filter(
      (guardian) =>
        guardian.name.toLowerCase().includes(keyword) ||
        guardian.phone.toLowerCase().includes(keyword) ||
        guardian.address.toLowerCase().includes(keyword)
    );
  }, [guardians, search]);

  return {
    guardians: filteredGuardians,
    loading,
    error,
    refresh,
    search,
    setSearch,
    createGuardian,
    updateGuardian,
    deleteGuardian,
  };
}
