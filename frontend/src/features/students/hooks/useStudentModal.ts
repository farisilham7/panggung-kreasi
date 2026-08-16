import { useState } from "react";

import type { Student } from "../types/student.types";

type ModalMode = "create" | "edit";

export default function useStudentModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [mode, setMode] = useState<ModalMode>("create");
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);

  const openCreate = () => {
    setMode("create");
    setSelectedStudent(null);
    setIsOpen(true);
  };

  const openEdit = (student: Student) => {
    setMode("edit");
    setSelectedStudent(student);
    setIsOpen(true);
  };

  const openDetail = (student: Student) => {
    setSelectedStudent(student);
    setIsDetailOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);

    setTimeout(() => {
      setSelectedStudent(null);
      setMode("create");
    }, 150);
  };

  const closeDetail = () => {
    setIsDetailOpen(false);

    setTimeout(() => {
      setSelectedStudent(null);
    }, 150);
  };

  return {
    isOpen,
    isDetailOpen,
    mode,
    selectedStudent,

    openCreate,
    openEdit,
    openDetail,

    closeModal,
    closeDetail,
  };
}
