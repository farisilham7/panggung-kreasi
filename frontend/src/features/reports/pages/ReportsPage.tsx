import { FileBarChart, Users, UserCheck, Clock3, Percent } from "lucide-react";

import SearchInput from "../../../components/ui/SearchInput";
import EmptyState from "../../../components/ui/EmptyState";
import DataTable from "../../../components/ui/DataTable";
import FilterChip from "../../../components/ui/FilterChip";
import Badge from "../../../components/ui/Badge";
import Button from "../../../components/ui/Button";
import StatCard from "../../../components/ui/Card/StatCard";

import useDashboard from "../../dashboard/hooks/useDashboard";
import useAttendanceHistory, {
  type AttendanceFilter,
} from "../../attendance/hooks/useAttendanceHistory";

import {
  exportInvitationsToCsv,
  exportInvitationsToPdf,
  printInvitationReport,
} from "../services/exportReport";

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

export default function ReportsPage() {
  const { stats, loading: statsLoading } = useDashboard();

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
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
        <div className="space-y-3">
          <h1 className="text-4xl md:text-5xl xl:text-6xl font-bold tracking-tight text-primary">
            Laporan
          </h1>

          <p className="text-lg leading-relaxed text-text-secondary">
            Rekapitulasi kehadiran tamu undangan Panggung Kreasi.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Button
            variant="outline"
            disabled={invitations.length === 0}
            onClick={() => exportInvitationsToCsv(invitations)}
          >
            Excel (CSV)
          </Button>

          <Button
            variant="outline"
            disabled={invitations.length === 0}
            onClick={() =>
              stats &&
              exportInvitationsToPdf(invitations, stats)
            }
          >
            PDF
          </Button>

          <Button
            disabled={invitations.length === 0}
            onClick={() =>
              stats &&
              printInvitationReport(invitations, stats)
            }
          >
            Cetak
          </Button>
        </div>
      </div>

      <div className="grid gap-7 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Undangan"
          value={statsLoading ? "-" : stats?.totalInvitation ?? 0}
          subtitle="Total tamu terdaftar"
          icon={Users}
        />

        <StatCard
          title="Hadir"
          value={statsLoading ? "-" : stats?.present ?? 0}
          subtitle="Sudah registrasi"
          icon={UserCheck}
        />

        <StatCard
          title="Belum Hadir"
          value={statsLoading ? "-" : stats?.waiting ?? 0}
          subtitle="Belum registrasi"
          icon={Clock3}
        />

        <StatCard
          title="Persentase Kehadiran"
          value={statsLoading ? "-" : `${stats?.percentage ?? 0}%`}
          subtitle="(Hadir / Total Undangan) × 100%"
          icon={Percent}
        />
      </div>

      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-primary">Daftar Kehadiran</h2>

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
          <div className="p-10 text-text-secondary">Memuat data laporan...</div>
        ) : error ? (
          <div className="space-y-6">
            <div className="text-red-500">{error}</div>
            <Button onClick={refresh}>Coba Lagi</Button>
          </div>
        ) : invitations.length === 0 ? (
          <EmptyState
            icon={<FileBarChart size={56} />}
            title="Belum ada data untuk direkap"
            description="Data akan muncul di sini setelah ada undangan yang terdaftar."
          />
        ) : (
          <DataTable
            headers={["Nama Wali", "Nama Murid", "Waktu Registrasi", "Status"]}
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
                <td className="px-6 py-5">{renderStatusBadge(item.attendance)}</td>
              </tr>
            ))}
          </DataTable>
        )}
      </div>
    </div>
  );
}
