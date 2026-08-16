import {
  FolderOpen,
  SearchX,
} from "lucide-react";

import Badge from "../../../components/ui/Badge";
import DataTable from "../../../components/ui/DataTable";
import ActionButtons from "../../../components/ui/ActionButtons";

import type { Student } from "../types/student.types";

interface StudentTableProps {
  data: Student[];

  isSearching: boolean;

  onDetail?: (student: Student) => void;

  onEdit?: (student: Student) => void;

  onDelete?: (student: Student) => void;
}

export default function StudentTable({
  data,
  isSearching,
  onDetail,
  onEdit,
  onDelete,
}: StudentTableProps) {
  const renderAttendance = (
    attendance: Student["attendance"]
  ) => {
    switch (attendance) {
      case "Hadir":
        return (
          <Badge variant="success">
            Hadir
          </Badge>
        );

      case "Menunggu":
        return (
          <Badge variant="warning">
            Menunggu
          </Badge>
        );

      case "Ditolak":
        return (
          <Badge variant="danger">
            Ditolak
          </Badge>
        );

      default:
        return null;
    }
  };

  /* ==========================
   * Empty State
   * ========================== */

  if (data.length === 0) {
    return (
      <div
        className="
          flex
          min-h-[420px]
          flex-col
          items-center
          justify-center

          rounded-3xl
          border
          border-dashed
          border-border

          bg-white

          px-8
          py-16

          text-center

          shadow-sm
        "
      >
        <div
          className="
            flex
            h-24
            w-24
            items-center
            justify-center

            rounded-full

            bg-secondary
          "
        >
          {isSearching ? (
            <SearchX
              size={44}
              className="text-primary"
            />
          ) : (
            <FolderOpen
              size={44}
              className="text-primary"
            />
          )}
        </div>

        <h3
          className="
            mt-8
            text-2xl
            font-bold
            text-primary
          "
        >
          {isSearching
            ? "Data tidak ditemukan"
            : "Belum ada data siswa"}
        </h3>

        <p
          className="
            mt-3
            max-w-md

            leading-7

            text-text-secondary
          "
        >
          {isSearching
            ? "Coba gunakan kata kunci lain atau ubah filter pencarian."
            : "Tambahkan data siswa pertama untuk mulai mengelola informasi siswa."}
        </p>
      </div>
    );
  }

  return (
    <DataTable
      headers={[
        "Nama Siswa",
        "NIS",
        "Kelas",
        "Nama Wali",
        "Status",
        "Aksi",
      ]}
    >
      {data.map((student) => (
        <tr
          key={student.id}
          className="
            border-t
            border-border

            even:bg-gray-50/40

            transition-all
            duration-200

            hover:bg-secondary/30
          "
        >
          <td className="px-6 py-5 font-medium text-primary">
            {student.name}
          </td>

          <td className="whitespace-nowrap px-6 py-5">
            {student.nis}
          </td>

          <td className="px-6 py-5">
            {student.className}
          </td>

          <td className="px-6 py-5">
            {student.guardianName}
          </td>

          <td className="px-6 py-5">
            {renderAttendance(
              student.attendance
            )}
          </td>

          <td className="px-6 py-5">
            <ActionButtons
              onView={() =>
                onDetail?.(student)
              }
              onEdit={() =>
                onEdit?.(student)
              }
              onDelete={() =>
                onDelete?.(student)
              }
            />
          </td>
        </tr>
      ))}
    </DataTable>
  );
}