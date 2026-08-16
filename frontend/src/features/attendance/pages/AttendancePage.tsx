import { ClipboardList } from "lucide-react";

import SearchInput from "../../../components/ui/SearchInput";
import EmptyState from "../../../components/ui/EmptyState";
import DataTable from "../../../components/ui/DataTable";
import FilterChip from "../../../components/ui/FilterChip";
import Badge from "../../../components/ui/Badge";
import Button from "../../../components/ui/Button";

import useAttendanceHistory, {
  type AttendanceFilter,
} from "../hooks/useAttendanceHistory";

import { formatDateTime } from "../../../utils/formatDate";

const FILTERS: { label: AttendanceFilter; variant: "primary" | "success" | "warning" | "danger" }[] = [
  { label: "Semua", variant: "primary" },
  { label: "Hadir", variant: "success" },
  { label: "Menunggu", variant: "warning" },
  { label: "Ditolak", variant: "danger" },
];

function renderStatusBadge(status: "Hadir" | "Menunggu" | "Ditolak") {
  switch (status) {
    case "Hadir":
      return <Badge variant="success">Hadir</Badge>;
    case "Ditolak":
      return <Badge variant="danger">Ditolak</Badge>;
    default:
      return <Badge variant="warning">Menunggu</Badge>;
  }
}

export default function AttendancePage() {
  const {
    invitations,
    loading,
    error,
    refresh,
    search,
    setSearch,
    filter,
    setFilter,
  } = useAttendanceHistory();

  return (
    <div className="space-y-10 animate-[fadeIn_.35s_ease]">
      <div className="space-y-3">
        <h1 className="text-4xl md:text-5xl xl:text-6xl font-bold tracking-tight text-primary">
          Kehadiran
        </h1>

        <p className="text-lg leading-relaxed text-text-secondary">
          Riwayat registrasi kehadiran tamu undangan — dapat dicari dan
          difilter berdasarkan status.
        </p>
      </div>

      <div className="max-w-3xl">
        <SearchInput
          placeholder="Cari nama wali atau nama murid..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="flex flex-wrap gap-4">
        {FILTERS.map((item) => (
          <FilterChip
            key={item.label}
            variant={item.variant}
            active={filter === item.label}
            onClick={() => setFilter(item.label)}
          >
            {item.label}
          </FilterChip>
        ))}
      </div>

      {loading ? (
        <div className="p-10 text-text-secondary">Memuat data kehadiran...</div>
      ) : error ? (
        <div className="space-y-6">
          <div className="text-red-500">{error}</div>
          <Button onClick={refresh}>Coba Lagi</Button>
        </div>
      ) : invitations.length === 0 ? (
        <EmptyState
          icon={<ClipboardList size={56} />}
          title="Belum ada data kehadiran"
          description="Data akan muncul di sini setelah tamu melakukan registrasi lewat Scanner."
        />
      ) : (
        <DataTable
          headers={["Nama Wali", "Nama Murid", "Waktu Registrasi", "Catatan", "Status"]}
        >
          {invitations.map((item) => (
            <tr
              key={item.id}
              className="border-t border-border transition-all duration-200 hover:bg-secondary/30"
            >
              <td className="px-6 py-5 text-text-primary">{item.guardianName}</td>
              <td className="px-6 py-5 text-text-primary">{item.studentName}</td>
              <td className="px-6 py-5 text-text-primary">
                {formatDateTime(item.registeredAt)}
              </td>
              <td className="px-6 py-5 max-w-xs truncate text-text-primary">
                {item.note || "-"}
              </td>
              <td className="px-6 py-5">{renderStatusBadge(item.attendance)}</td>
            </tr>
          ))}
        </DataTable>
      )}
    </div>
  );
}
