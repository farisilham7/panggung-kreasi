import {
  useCallback,
  useState,
} from "react";

import type {
  Invitation,
} from "../types/invitation.types";

import {
  findInvitationByBarcode,
} from "../services/invitationLookup.service";

/* ==========================================
 * useInvitationLookup
 * ========================================== */

export default function useInvitationLookup() {

  const [loading, setLoading] =
    useState(false);

  const [invitation, setInvitation] =
    useState<Invitation | null>(null);

  const [error, setError] =
    useState<string | null>(null);

  const [
    lastBarcode,
    setLastBarcode,
  ] = useState<string | null>(null);

  /* ==========================================
   * Lookup
   * ========================================== */

  const lookup = useCallback(
    async (barcode: string) => {

      setLoading(true);

      setError(null);

      setInvitation(null);

      setLastBarcode(barcode);

      try {

        const result =
          await findInvitationByBarcode(
            barcode
          );

        if (!result) {

          setError(
            "Undangan tidak ditemukan."
          );

        } else {

          setInvitation(result);

        }

      } catch {

        setError(
          "Terjadi kesalahan saat mencari data undangan."
        );

      } finally {

        setLoading(false);

      }

    },
    []
  );

  /* ==========================================
   * Refresh
   * ========================================== */

  const refresh = useCallback(
    async () => {

      if (!lastBarcode) return;

      await lookup(lastBarcode);

    },
    [
      lastBarcode,
      lookup,
    ]
  );

  /* ==========================================
   * Reset
   * ========================================== */

  const reset = () => {

    setInvitation(null);

    setError(null);

  };

  return {

    loading,

    invitation,

    error,

    lookup,

    refresh,

    reset,

  };

}