import { useState } from "react";

import type { Guardian } from "../types/guardian.types";

type ModalMode =
  | "create"
  | "edit";

export default function useGuardianModal() {
  const [
    isOpen,
    setIsOpen,
  ] = useState(false);

  const [
    isDetailOpen,
    setIsDetailOpen,
  ] = useState(false);

  const [
    mode,
    setMode,
  ] =
    useState<ModalMode>("create");

  const [
    selectedGuardian,
    setSelectedGuardian,
  ] =
    useState<Guardian | null>(
      null
    );

  /* ==========================
   * Create
   * ========================== */

  const openCreate = () => {

    setMode("create");

    setSelectedGuardian(
      null
    );

    setIsOpen(true);

  };

  /* ==========================
   * Edit
   * ========================== */

  const openEdit = (
    guardian: Guardian
  ) => {

    setMode("edit");

    setSelectedGuardian(
      guardian
    );

    setIsOpen(true);

  };

  /* ==========================
   * Detail
   * ========================== */

  const openDetail = (
    guardian: Guardian
  ) => {

    setSelectedGuardian(
      guardian
    );

    setIsDetailOpen(true);

  };

  /* ==========================
   * Close Form
   * ========================== */

  const closeModal = () => {

    setIsOpen(false);

    setTimeout(() => {

      setSelectedGuardian(
        null
      );

      setMode("create");

    }, 150);

  };

  /* ==========================
   * Close Detail
   * ========================== */

  const closeDetail = () => {

    setIsDetailOpen(false);

    setTimeout(() => {

      setSelectedGuardian(
        null
      );

    }, 150);

  };

  return {

    isOpen,

    isDetailOpen,

    mode,

    selectedGuardian,

    openCreate,

    openEdit,

    openDetail,

    closeModal,

    closeDetail,

  };
}