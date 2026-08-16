import { useState } from "react";
import toast from "react-hot-toast";

import {
  StudentTable,
  StudentToolbar,
  StudentDetailModal,
} from "../components";

import StudentModal from "../components/StudentModal";
import DeleteStudentDialog from "../components/DeleteStudentDialog";

import useStudentModal from "../hooks/useStudentModal";
import useStudents from "../hooks/useStudents";

import type { Student } from "../types/student.types";
import type { StudentFormData } from "../hooks/useStudentForm";
import Button from "../../../components/ui/Button";

export default function StudentsPage() {
  const {
    students,
    loading,
    error,
    refresh,
    search,
    setSearch,
    filter,
    setFilter,
    createStudent,
    updateStudent,
    deleteStudent,
  } = useStudents();

  const {
    isOpen,
    isDetailOpen,
    mode,
    selectedStudent,

    openCreate,
    openEdit,
    openDetail,

    closeModal,
    closeDetail,
  } = useStudentModal();

  /* ============================
   * Delete Dialog
   * ============================ */

  const [studentToDelete, setStudentToDelete] = useState<Student | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  /* ============================
   * Loading / Error
   * ============================ */

  if (loading) {
    return <div className="p-8">Memuat data siswa...</div>;
  }

  if (error) {
    return (
      <div className="space-y-4 p-8">
        <div className="text-red-500">{error}</div>
        <Button onClick={refresh}>Coba Lagi</Button>
      </div>
    );
  }

  /* ============================
   * Submit
   * ============================ */

  const handleSubmit = async (form: StudentFormData) => {
    try {
      if (mode === "edit" && selectedStudent) {
        await updateStudent(selectedStudent.id, form);
        toast.success("Data siswa berhasil diperbarui.");
      } else {
        await createStudent(form);
        toast.success("Data siswa berhasil ditambahkan.");
      }

      closeModal();
    } catch {
      toast.error("Gagal menyimpan data siswa.");
    }
  };

  /* ============================
   * Delete
   * ============================ */

  const handleDelete = async () => {
    if (!studentToDelete) return;

    setDeleteLoading(true);

    await new Promise((resolve) => setTimeout(resolve, 500));

    await deleteStudent(studentToDelete.id);

    toast.dismiss();
    toast.success("Data siswa berhasil dihapus.");

    setDeleteLoading(false);
    setStudentToDelete(null);
  };

  return (
    <>
      <div className="space-y-8">
        {/* Header */}

        <div>
          <h1 className="text-5xl font-bold text-primary">Data Siswa</h1>

          <p className="mt-3 text-text-secondary">
            Kelola seluruh data siswa yang telah terdaftar pada sistem.
          </p>
        </div>

        {/* Toolbar */}

        <StudentToolbar
          search={search}
          onSearchChange={setSearch}
          filter={filter}
          onFilterChange={setFilter}
          onAdd={openCreate}
        />

        {/* Table */}

        <StudentTable
          data={students}
          isSearching={search.trim() !== "" || filter !== "Semua"}
          onDetail={openDetail}
          onEdit={openEdit}
          onDelete={(student) => setStudentToDelete(student)}
        />
      </div>

      {/* Form Modal */}

      <StudentModal
        open={isOpen}
        mode={mode}
        student={selectedStudent}
        onClose={closeModal}
        onSubmit={handleSubmit}
      />

      {/* Detail Modal */}

      <StudentDetailModal
        open={isDetailOpen}
        student={selectedStudent}
        onClose={closeDetail}
      />

      {/* Delete Dialog */}

      <DeleteStudentDialog
        open={studentToDelete !== null}
        studentName={studentToDelete?.name}
        loading={deleteLoading}
        onCancel={() => setStudentToDelete(null)}
        onConfirm={handleDelete}
      />
    </>
  );
}
