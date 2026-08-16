import { useState } from "react";

import type { Invitation } from "../types/invitation.types";

type ModalMode = "create" | "edit";

export default function useInvitationModal() {
  /* ==========================
   * Form Modal
   * ========================== */

  const [isFormOpen, setIsFormOpen] =
    useState(false);

  /* ==========================
   * Detail Modal
   * ========================== */

  const [isDetailOpen, setIsDetailOpen] =
    useState(false);

  /* ==========================
   * Mode
   * ========================== */

  const [mode, setMode] =
    useState<ModalMode>("create");

  /* ==========================
   * Selected Invitation
   * ========================== */

  const [
    selectedInvitation,
    setSelectedInvitation,
  ] =
    useState<Invitation | null>(
      null
    );

  /* ==========================
   * Open Create
   * ========================== */

  const openCreate = () => {
    setMode("create");

    setSelectedInvitation(null);

    setIsFormOpen(true);
  };

  /* ==========================
   * Open Edit
   * ========================== */

  const openEdit = (
    invitation: Invitation
  ) => {
    setMode("edit");

    setSelectedInvitation(
      invitation
    );

    setIsFormOpen(true);
  };

  /* ==========================
   * Open Detail
   * ========================== */

  const openDetail = (
    invitation: Invitation
  ) => {
    setSelectedInvitation(
      invitation
    );

    setIsDetailOpen(true);
  };

  /* ==========================
   * Close Form
   * ========================== */

  const closeForm = () => {
    setIsFormOpen(false);

    setTimeout(() => {
      setSelectedInvitation(null);

      setMode("create");
    }, 150);
  };

  /* ==========================
   * Close Detail
   * ========================== */

  const closeDetail = () => {
    setIsDetailOpen(false);

    setTimeout(() => {
      setSelectedInvitation(null);
    }, 150);
  };

  return {
    /* State */

    isFormOpen,

    isDetailOpen,

    mode,

    selectedInvitation,

    /* Actions */

    openCreate,

    openEdit,

    openDetail,

    closeForm,

    closeDetail,
  };
}