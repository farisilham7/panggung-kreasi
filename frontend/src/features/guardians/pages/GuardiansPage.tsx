import { useState } from "react";
import toast from "react-hot-toast";

import {
  GuardianTable,
  GuardianToolbar,
} from "../components";

import GuardianModal from "../components/GuardianModal";
import GuardianDetailModal from "../components/GuardianDetailModal";
import DeleteGuardianDialog from "../components/DeleteGuardianDialog";

import useGuardianModal from "../hooks/useGuardianModal";
import useGuardians from "../hooks/useGuardians";

import type { Guardian } from "../types/guardian.types";
import type { GuardianFormData } from "../hooks/useGuardianForm";

export default function GuardiansPage() {
  const {
    guardians,

    loading,

    error,

    refresh,

    search,

    setSearch,

    createGuardian,

    updateGuardian,

    deleteGuardian,
  } = useGuardians();

  const {
    isOpen,
    mode,
    selectedGuardian,
    openCreate,
    openEdit,
    closeModal,
  } = useGuardianModal();

  const [detailGuardian, setDetailGuardian] =
    useState<Guardian | null>(null);

  const [guardianToDelete, setGuardianToDelete] =
    useState<Guardian | null>(null);

  const [deleteLoading, setDeleteLoading] =
    useState(false);

  /* ============================
   * Loading
   * ============================ */

  if (loading) {
    return (
      <div className="p-8">
        Memuat data wali...
      </div>
    );
  }

  /* ============================
   * Error
   * ============================ */

  if (error) {
    return (
      <div className="space-y-4 p-8">
        <div className="text-red-500">
          {error}
        </div>

        <button onClick={refresh}>
          Coba Lagi
        </button>
      </div>
    );
  }

  /* ============================
   * Submit
   * ============================ */

  const handleSubmit = async (
    form: GuardianFormData
  ) => {
    try {
      if (
        mode === "edit" &&
        selectedGuardian
      ) {
        await updateGuardian(
          selectedGuardian.id,
          form
        );

        toast.success(
          "Data wali berhasil diperbarui."
        );
      } else {
        await createGuardian(form);

        toast.success(
          "Data wali berhasil ditambahkan."
        );
      }

      closeModal();
    } catch {
      toast.error(
        "Gagal menyimpan data wali."
      );
    }
  };

  /* ============================
   * Delete
   * ============================ */

  const handleDelete = async () => {
    if (!guardianToDelete) return;

    try {
      setDeleteLoading(true);

      await deleteGuardian(
        guardianToDelete.id
      );

      toast.success(
        "Data wali berhasil dihapus."
      );

      setGuardianToDelete(null);
    } catch {
      toast.error(
        "Gagal menghapus data wali."
      );
    } finally {
      setDeleteLoading(false);
    }
  };

  return (
    <>
      <div className="space-y-8">
        {/* Header */}

        <div>
          <h1 className="text-5xl font-bold text-primary">
            Data Wali
          </h1>

          <p className="mt-3 text-text-secondary">
            Kelola seluruh data wali
            murid yang telah
            terdaftar pada sistem.
          </p>
        </div>

        {/* Toolbar */}

        <GuardianToolbar
          search={search}
          onSearchChange={setSearch}
          onAdd={openCreate}
        />

        {/* Table */}

        <GuardianTable
          data={guardians}
          isSearching={search.trim() !== ""}
          onDetail={(guardian) =>
            setDetailGuardian(guardian)
          }
          onEdit={openEdit}
          onDelete={(guardian) =>
            setGuardianToDelete(
              guardian
            )
          }
        />
      </div>

      {/* Form Modal */}

      <GuardianModal
        open={isOpen}
        mode={mode}
        guardian={selectedGuardian}
        onClose={closeModal}
        onSubmit={handleSubmit}
      />

      {/* Detail Modal */}

      <GuardianDetailModal
        open={
          detailGuardian !== null
        }
        guardian={detailGuardian}
        onClose={() =>
          setDetailGuardian(null)
        }
      />

      {/* Delete Dialog */}

      <DeleteGuardianDialog
        open={
          guardianToDelete !== null
        }
        guardianName={
          guardianToDelete?.name
        }
        loading={deleteLoading}
        onCancel={() =>
          setGuardianToDelete(null)
        }
        onConfirm={handleDelete}
      />
    </>
  );
}