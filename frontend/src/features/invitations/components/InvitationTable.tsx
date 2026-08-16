import {
  FolderOpen,
  SearchX,
} from "lucide-react";

import Badge from "../../../components/ui/Badge";
import DataTable from "../../../components/ui/DataTable";
import ActionButtons from "../../../components/ui/ActionButtons";

import type { Invitation } from "../types/invitation.types";

interface InvitationTableProps {
  data: Invitation[];

  isSearching?: boolean;

  onDetail?: (
    invitation: Invitation
  ) => void;

  onEdit?: (
    invitation: Invitation
  ) => void;

  onDelete?: (
    invitation: Invitation
  ) => void;
}

export default function InvitationTable({
  data,
  isSearching = false,
  onDetail,
  onEdit,
  onDelete,
}: InvitationTableProps) {
  const renderAttendance = (
  attendance: Invitation["attendance"]
) => {
  switch (attendance) {
    case "Menunggu":
      return (
        <Badge variant="warning">
          Menunggu
        </Badge>
      );

    case "Hadir":
      return (
        <Badge variant="success">
          Hadir
        </Badge>
      );

    default:
      return null;
  }
};

  /* ==========================
   * Empty State
   * ========================== */

  if (
    data.length === 0 &&
    !isSearching
  ) {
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
          <FolderOpen
            size={44}
            className="text-primary"
          />
        </div>

        <h3
          className="
            mt-8
            text-2xl
            font-bold
            text-primary
          "
        >
          Belum ada data undangan
        </h3>

        <p
          className="
            mt-3
            max-w-md
            leading-7
            text-text-secondary
          "
        >
          Tambahkan data undangan
          pertama untuk mulai
          mengelola registrasi.
        </p>
      </div>
    );
  }

  /* ==========================
   * No Search Result
   * ========================== */

  if (
    data.length === 0 &&
    isSearching
  ) {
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
          <SearchX
            size={44}
            className="text-primary"
          />
        </div>

        <h3
          className="
            mt-8
            text-2xl
            font-bold
            text-primary
          "
        >
          Data tidak ditemukan
        </h3>

        <p
          className="
            mt-3
            max-w-md
            leading-7
            text-text-secondary
          "
        >
          Coba gunakan kata kunci
          lain atau ubah filter
          pencarian.
        </p>
      </div>
    );
  }

  /* ==========================
   * Table
   * ========================== */

  return (
    <DataTable
      headers={[
        "Nama Wali",
        "Nama Murid",
        "Token",
        "Status",
        "Aksi",
      ]}
    >
      {data.map((invitation) => (
        <tr
          key={invitation.id}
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
            {invitation.guardianName}
          </td>

          <td className="px-6 py-5">
            {invitation.studentName}
          </td>

          <td
            className="
              px-6
              py-5

              font-mono
              text-sm
            "
          >
            {invitation.token}
          </td>

          <td className="px-6 py-5">
            {renderAttendance(
              invitation.attendance
            )}
          </td>

          <td className="px-6 py-5">
            <ActionButtons
              onView={() =>
                onDetail?.(
                  invitation
                )
              }
              onEdit={() =>
                onEdit?.(
                  invitation
                )
              }
              onDelete={() =>
                onDelete?.(
                  invitation
                )
              }
            />
          </td>
        </tr>
      ))}
    </DataTable>
  );
}