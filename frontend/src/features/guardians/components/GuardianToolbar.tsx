import { Search, Plus } from "lucide-react";

import Button from "../../../components/ui/Button";

interface GuardianToolbarProps {
  search: string;
  onSearchChange: (value: string) => void;
  onAdd: () => void;
}

export default function GuardianToolbar({
  search,
  onSearchChange,
  onAdd,
}: GuardianToolbarProps) {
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

      <div className="relative w-full lg:max-w-md">
        <Search
          size={20}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
        />

        <input
          type="text"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Cari nama wali, nomor HP, atau alamat..."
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

      <div className="flex flex-col gap-3 sm:flex-row">
        <Button onClick={onAdd} className="min-w-[180px]">
          <Plus size={18} />
          Tambah Wali
        </Button>
      </div>
    </div>
  );
}
