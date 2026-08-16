import {
  FolderOpen,
  SearchX,
} from "lucide-react";

import DataTable from "../../../components/ui/DataTable";
import ActionButtons from "../../../components/ui/ActionButtons";

import type { Guardian } from "../types/guardian.types";

interface GuardianTableProps {
  data: Guardian[];

  isSearching: boolean;

  onDetail?: (
    guardian: Guardian
  ) => void;

  onEdit?: (
    guardian: Guardian
  ) => void;

  onDelete?: (
    guardian: Guardian
  ) => void;
}

export default function GuardianTable({
  data,
  isSearching,
  onDetail,
  onEdit,
  onDelete,
}: GuardianTableProps) {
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
            : "Belum ada data wali"}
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
            : "Tambahkan data wali pertama untuk mulai mengelola informasi wali."}
        </p>
      </div>
    );
  }

  return (
    <DataTable
      headers={[
        "Nama Wali",
        "No. HP",
        "Alamat",
        "Aksi",
      ]}
    >
      {data.map((guardian) => (
        <tr
          key={guardian.id}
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
            {guardian.name}
          </td>

          <td className="whitespace-nowrap px-6 py-5">
            {guardian.phone}
          </td>

          <td className="px-6 py-5 max-w-xs truncate">
            {guardian.address || "-"}
          </td>

          <td className="px-6 py-5">
            <ActionButtons
              onView={() =>
                onDetail?.(guardian)
              }
              onEdit={() =>
                onEdit?.(guardian)
              }
              onDelete={() =>
                onDelete?.(guardian)
              }
            />
          </td>
        </tr>
      ))}
    </DataTable>
  );
}