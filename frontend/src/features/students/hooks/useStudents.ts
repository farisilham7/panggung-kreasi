import {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";

import type { Student } from "../types/student.types";
import type { StudentFormData } from "./useStudentForm";

import {
  getStudents,
  createStudent as createStudentApi,
  updateStudent as updateStudentApi,
  deleteStudent as deleteStudentApi,
} from "../../../api/students.api";

export default function useStudents() {
  const [
    students,
    setStudents,
  ] = useState<Student[]>([]);

  const [
    loading,
    setLoading,
  ] = useState(true);

  const [
    error,
    setError,
  ] = useState<string | null>(null);

  const [
    search,
    setSearch,
  ] = useState("");

  const [
    filter,
    setFilter,
  ] = useState<
    | "Semua"
    | "Hadir"
    | "Menunggu"
    | "Ditolak"
  >("Semua");

  /* ============================
   * Load
   * ============================ */

  const loadStudents =
    useCallback(async () => {

      try {

        setLoading(true);

        setError(null);

        const data =
          await getStudents();

        setStudents(data);

      } catch {

        setError(
          "Gagal memuat data siswa."
        );

      } finally {

        setLoading(false);

      }

    }, []);

  useEffect(() => {

    loadStudents();

  }, [loadStudents]);

  const refresh =
    useCallback(() => {

      loadStudents();

    }, [loadStudents]);

  /* ============================
   * Create
   * ============================ */

  const createStudent =
    async (
      form: StudentFormData
    ) => {

      const student =
        await createStudentApi(
          form
        );

      setStudents((prev) => [

        student,

        ...prev,

      ]);

      return student;

    };

  /* ============================
   * Update
   * ============================ */

  const updateStudent =
    async (
      id: string,
      form: StudentFormData
    ) => {

      const student =
        await updateStudentApi(
          id,
          form
        );

      setStudents((prev) =>

        prev.map((item) =>

          item.id === id
            ? student
            : item

        )

      );

      return student;

    };

  /* ============================
   * Delete
   * ============================ */

  const deleteStudent =
    async (
      id: string
    ) => {

      await deleteStudentApi(
        id
      );

      setStudents((prev) =>

        prev.filter(
          (item) =>
            item.id !== id
        )

      );

    };

  /* ============================
   * Search & Filter
   * ============================ */

  const filteredStudents =
    useMemo(() => {

      return students.filter(
        (student) => {

          const keyword =
            search
              .trim()
              .toLowerCase();

          const matchSearch =

            student.name
              .toLowerCase()
              .includes(keyword)

            ||

            student.nis
              .toLowerCase()
              .includes(keyword)

            ||

            student.className
              .toLowerCase()
              .includes(keyword)

            ||

            student.guardianName
              .toLowerCase()
              .includes(keyword);

          const matchFilter =

            filter === "Semua"

              ? true

              : student.attendance === filter;

          return (

            matchSearch &&
            matchFilter

          );

        }

      );

    }, [

      students,

      search,

      filter,

    ]);

  return {

    students:
      filteredStudents,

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

  };
}