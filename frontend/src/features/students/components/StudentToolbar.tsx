import { Search, Plus } from "lucide-react";

import Button from "../../../components/ui/Button";

interface StudentToolbarProps {
  search: string;
  onSearchChange: (value: string) => void;

  filter:
    | "Semua"
    | "Hadir"
    | "Menunggu"
    | "Ditolak";

  onFilterChange: (
    value:
      | "Semua"
      | "Hadir"
      | "Menunggu"
      | "Ditolak"
  ) => void;

  onAdd: () => void;
}

export default function StudentToolbar({
  search,
  onSearchChange,
  filter,
  onFilterChange,
  onAdd,
}: StudentToolbarProps) {
  return (
    <div
      className="
        flex
        flex-col
        gap-4

        rounded-3xl
        bg-white

        p-6

        shadow-sm

        lg:flex-row
        lg:items-center
        lg:justify-between
      "
    >
      {/* Search */}

      <div
        className="
          relative

          w-full

          lg:max-w-md
        "
      >
        <Search
          size={20}
          className="
            absolute
            left-4
            top-1/2

            -translate-y-1/2

            text-gray-400
          "
        />

        <input
          type="text"
          value={search}
          onChange={(e) =>
            onSearchChange(
              e.target.value
            )
          }
          placeholder="Cari nama siswa, NIS, kelas..."
          className="
            w-full

            rounded-2xl

            border
            border-border

            py-3
            pl-12
            pr-4

            outline-none

            transition-all
            duration-300

            focus:border-primary
            focus:ring-4
            focus:ring-primary/10
          "
        />
      </div>

      {/* Right */}

      <div
        className="
          flex
          flex-col
          gap-3

          sm:flex-row
        "
      >
        <select
          value={filter}
          onChange={(e) =>
            onFilterChange(
              e.target.value as
                | "Semua"
                | "Hadir"
                | "Menunggu"
                | "Ditolak"
            )
          }
          className="
            rounded-2xl

            border
            border-border

            bg-white

            px-5
            py-3

            outline-none

            transition-all
            duration-300

            focus:border-primary
            focus:ring-4
            focus:ring-primary/10
          "
        >
          <option value="Semua">
            Semua Status
          </option>

          <option value="Hadir">
            Hadir
          </option>

          <option value="Menunggu">
            Menunggu
          </option>

          <option value="Ditolak">
            Ditolak
          </option>
        </select>

        <Button
          onClick={onAdd}
          className="min-w-[180px]"
        >
          <Plus size={18} />

          Tambah Siswa
        </Button>
      </div>
    </div>
  );
}