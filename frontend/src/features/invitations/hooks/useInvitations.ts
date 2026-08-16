import { useCallback, useEffect, useMemo, useState } from "react";
import type { Invitation } from "../types/invitation.types";
import type { InvitationFormData } from "./useInvitationForm";
import {
  getInvitations,
  createInvitationApi,
  updateInvitationApi,
  deleteInvitationApi,
} from "../../../api";

export default function useInvitations() {
  const [invitations, setInvitations] =
  useState<Invitation[]>([]);
const loadInvitations =
  useCallback(async () => {

    try {

      setLoading(true);

      setError(null);

      const data =
        await getInvitations();

      setInvitations(data);

    } catch {

      setError(
        "Gagal memuat data undangan."
      );

    } finally {

      setLoading(false);

    }

  }, []);
  const refresh = loadInvitations;
  useEffect(() => {
  loadInvitations();
}, [loadInvitations]);
    const [
  loading,
  setLoading,
] = useState(true);

const [
  error,
  setError,
] = useState<string | null>(
  null
);

  const [search, setSearch] =
    useState("");

  const [filter, setFilter] =
    useState<
      "Semua" |
      "Menunggu" |
      "Hadir"
    >("Semua");


  /* ==========================
   * CREATE
   * ========================== */

  const createInvitation = async (
  form: InvitationFormData
) => {

  const invitation =
    await createInvitationApi({

      studentId:
        form.studentId,

    });

  await loadInvitations();

  return invitation;

};

  /* ==========================
   * UPDATE
   * ========================== */

  const updateInvitation = async (
  id: string,
  form: InvitationFormData
) => {

  const invitation =
    await updateInvitationApi(

      id,

      {

        studentId:
          form.studentId,

      }

    );

  await loadInvitations();

  return invitation;

};

  /* ==========================
   * DELETE
   * ========================== */

  const deleteInvitation = async (
  id: string
) => {

  await deleteInvitationApi(
    id
  );

  await loadInvitations();

};

  /* ==========================
   * FILTER
   * ========================== */

  const filteredInvitations =
    useMemo(() => {
      return invitations.filter(
        (item) => {
          const keyword =
            search
              .trim()
              .toLowerCase();

          const matchSearch =
            item.guardianName
              .toLowerCase()
              .includes(keyword) ||
            item.studentName
              .toLowerCase()
              .includes(keyword) ||
            item.token
              .toLowerCase()
              .includes(keyword);

          const matchFilter =
            filter === "Semua"
              ? true
              : item.attendance ===
                filter;

          return (
            matchSearch &&
            matchFilter
          );
        }
      );
    }, [
      invitations,
      search,
      filter,
    ]);

  return {
  invitations: filteredInvitations,

  loading,

  error,

  refresh,

  search,

  setSearch,

  filter,

  setFilter,

  createInvitation,

  updateInvitation,

  deleteInvitation,
};
}