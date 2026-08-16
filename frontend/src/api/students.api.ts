import api from "./api";

import type { Student } from "../features/students/types/student.types";
import type { StudentFormData } from "../features/students/hooks/useStudentForm";

/* ===========================
   API Response
=========================== */

interface StudentApiResponse {
  id: string;
  guardianId: string;
  guardianName: string;
  name: string;
  nis: string;
  className: string;
  attendance: "Hadir" | "Menunggu" | "Ditolak";
  createdAt: string;
}

interface StudentCollectionResponse {
  data: StudentApiResponse[];
}

/* ===========================
   Mapper
=========================== */

function mapStudent(item: StudentApiResponse): Student {
  return {
    id: item.id,
    guardianId: item.guardianId,
    guardianName: item.guardianName,
    name: item.name,
    nis: item.nis,
    className: item.className,
    attendance: item.attendance,
    createdAt: item.createdAt,
  };
}

/* ===========================
   GET ALL
=========================== */

export async function getStudents(): Promise<Student[]> {
  const response = await api.get<StudentCollectionResponse>("/students");
  return response.data.data.map(mapStudent);
}

/* ===========================
   GET DETAIL
=========================== */

export async function getStudent(id: string): Promise<Student> {
  const response = await api.get<{ data: StudentApiResponse }>(`/students/${id}`);
  return mapStudent(response.data.data);
}

/* ===========================
   CREATE
=========================== */

export async function createStudent(payload: StudentFormData): Promise<Student> {
  const response = await api.post<{ data: StudentApiResponse }>("/students", {
    guardian_id: payload.guardianId,
    name: payload.name,
    nis: payload.nis,
    class_name: payload.className,
  });

  return mapStudent(response.data.data);
}

/* ===========================
   UPDATE
=========================== */

export async function updateStudent(id: string, payload: StudentFormData): Promise<Student> {
  const response = await api.put<{ data: StudentApiResponse }>(`/students/${id}`, {
    guardian_id: payload.guardianId,
    name: payload.name,
    nis: payload.nis,
    class_name: payload.className,
  });

  return mapStudent(response.data.data);
}

/* ===========================
   DELETE
=========================== */

export async function deleteStudent(id: string): Promise<void> {
  await api.delete(`/students/${id}`);
}
