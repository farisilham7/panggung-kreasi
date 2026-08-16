import {
  useEffect,
  useState,
} from "react";
import toast from "react-hot-toast";

import {
  InvitationTable,
  InvitationToolbar,
} from "../components";
import {
  useLocation,
  useNavigate,
} from "react-router-dom";


import InvitationModal from "../components/InvitationModal";
import InvitationDetailModal from "../components/InvitationDetailModal";
import DeleteInvitationDialog from "../components/DeleteInvitationDialog";

import useInvitationModal from "../hooks/useInvitationModal";
import useInvitations from "../hooks/useInvitations";

import type { Invitation } from "../types/invitation.types";
import type { InvitationFormData } from "../hooks/useInvitationForm";
import Button from "../../../components/ui/Button";

export default function InvitationsPage() {
  const location = useLocation();

  const navigate = useNavigate();
  const {

  invitations,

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

} = useInvitations();

  const {
    isFormOpen,
    isDetailOpen,

    mode,

    selectedInvitation,

    openCreate,
    openEdit,
    openDetail,

    closeForm,
    closeDetail,
  } = useInvitationModal();

  useEffect(() => {
  if (!location.state?.openCreate) {
    return;
  }

  openCreate();

  navigate(
    location.pathname,
    {
      replace: true,
      state: {},
    }
  );

}, [
  location,
  navigate,
  openCreate,
]);

  /* ============================
   * Delete Dialog
   * ============================ */

  const [
    invitationToDelete,
    setInvitationToDelete,
  ] =
    useState<Invitation | null>(null);

  const [
    deleteLoading,
    setDeleteLoading,
  ] = useState(false);


  if (loading) {

  return (

    <div className="p-8">

      Memuat data undangan...

    </div>

  );

}

if (error) {

  return (

    <div className="space-y-4 p-8">

      <div className="text-red-500">

        {error}

      </div>

      <Button
        onClick={refresh}
      >
        Coba Lagi
      </Button>

    </div>

  );

}


  /* ============================
   * Submit
   * ============================ */

  const handleSubmit = async (
    form: InvitationFormData
  ) => {
    if (
      mode === "edit" &&
      selectedInvitation
    ) {
      await updateInvitation(
  selectedInvitation.id,
  form
);

      toast.dismiss();

      toast.success(
        "Data undangan berhasil diperbarui."
      );
    } else {
      const invitation =
  await createInvitation(form);

      toast.dismiss();

      toast.success(
        <>
          <div className="font-semibold">
            Undangan berhasil dibuat
          </div>

          <div className="mt-1 text-sm">
            Token:
            <span className="ml-1 font-mono font-bold">
              {invitation.token}
            </span>
          </div>
        </>
      );
    }

    closeForm();
  };

  /* ============================
   * Delete
   * ============================ */

  const handleDelete =
    async () => {
      if (!invitationToDelete)
        return;

      setDeleteLoading(true);

      await new Promise(
        (resolve) =>
          setTimeout(
            resolve,
            500
          )
      );

      await deleteInvitation(
    invitationToDelete.id
);

      toast.dismiss();

      toast.success(
        "Data undangan berhasil dihapus."
      );

      setDeleteLoading(false);

      setInvitationToDelete(null);
    };

  return (
    <>
      <div className="space-y-8">
        {/* Header */}

        <div>
          <h1 className="text-5xl font-bold text-primary">
            Data Undangan
          </h1>

          <p className="mt-3 text-text-secondary">
            Kelola seluruh data
            undangan yang akan
            digunakan pada proses
            registrasi kehadiran.
          </p>
        </div>

        {/* Toolbar */}

        <InvitationToolbar
          search={search}
          onSearchChange={
            setSearch
          }
          filter={filter}
          onFilterChange={
            setFilter
          }
          onAdd={openCreate}
        />

        {/* Table */}

        <InvitationTable
          data={invitations}
          isSearching={search.trim().length > 0}
          onDetail={openDetail}
          onEdit={openEdit}
          onDelete={(
            invitation
          ) =>
            setInvitationToDelete(
              invitation
            )
          }
        />
      </div>

      {/* Form Modal */}

      <InvitationModal
        open={isFormOpen}
        mode={mode}
        invitation={
          selectedInvitation
        }
        onClose={closeForm}
        onSubmit={handleSubmit}
      />

      {/* Detail Modal */}

      <InvitationDetailModal
        open={isDetailOpen}
        invitation={
          selectedInvitation
        }
        onClose={closeDetail}
        onDownload={(
          invitation
        ) =>
          console.log(
            "Download",
            invitation
          )
        }
        onPrint={(
          invitation
        ) =>
          console.log(
            "Print",
            invitation
          )
        }
      />

      {/* Delete Dialog */}

      <DeleteInvitationDialog
        open={
          invitationToDelete !==
          null
        }
        invitationName={
          invitationToDelete?.guardianName
        }
        loading={
          deleteLoading
        }
        onCancel={() =>
          setInvitationToDelete(
            null
          )
        }
        onConfirm={
          handleDelete
        }
      />
    </>
  );
}