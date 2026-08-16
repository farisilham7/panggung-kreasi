import { useNavigate } from "react-router-dom";
import { FolderOpen, SearchX } from "lucide-react";

import SearchInput from "../../../components/ui/SearchInput";
import EmptyState from "../../../components/ui/EmptyState";
import Button from "../../../components/ui/Button";
import DataTable from "../../../components/ui/DataTable";
import StatCard from "../../../components/ui/Card/StatCard";
import FilterChip from "../../../components/ui/FilterChip";
import Badge from "../../../components/ui/Badge";

import { useDashboard } from "../hooks";
import { useHealthCheck } from "../../system/hooks";
import useAttendanceHistory, {
  type AttendanceFilter,
} from "../../attendance/hooks/useAttendanceHistory";
import useInvitationModal from "../../invitations/hooks/useInvitationModal";
import InvitationDetailModal from "../../invitations/components/InvitationDetailModal";

import { Users, UserCheck, Clock3, Percent } from "lucide-react";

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

const RECENT_COUNT = 5;

export default function DashboardPage() {
  const navigate = useNavigate();

  const {
    stats,
    loading: dashboardLoading,
    error: dashboardError,
    refresh,
  } = useDashboard();

  const { connected, loading: healthLoading } = useHealthCheck();

  const {
    invitations,
    loading: listLoading,
    search,
    setSearch,
    filter,
    setFilter,
  } = useAttendanceHistory();

  const { isDetailOpen, selectedInvitation, openDetail, closeDetail } =
    useInvitationModal();

  const handleScanQR = () => navigate("/dashboard/scanner");

  const handleCreateInvitation = () =>
    navigate("/dashboard/invitations", { state: { openCreate: true } });

  const isSearching = search.trim() !== "" || filter !== "Semua";
  const recentInvitations = invitations.slice(0, RECENT_COUNT);

  if (dashboardLoading) {
    return <div className="p-10">Memuat dashboard...</div>;
  }

  if (dashboardError) {
    return (
      <div className="space-y-6 p-10">
        <div className="text-red-500">{dashboardError}</div>
        <Button onClick={refresh}>Coba Lagi</Button>
      </div>
    );
  }

  return (
    <div className="space-y-10 animate-[fadeIn_.35s_ease]">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
        <div className="space-y-4">
          <h1 className="text-4xl md:text-5xl xl:text-6xl font-bold tracking-tight text-primary">
            Dashboard
          </h1>

          <div className="mt-3 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-sm font-medium">
            <div
              className={`h-2 w-2 rounded-full ${
                healthLoading
                  ? "bg-yellow-400"
                  : connected
                  ? "bg-green-500"
                  : "bg-red-500"
              }`}
            />
            <span>
              {healthLoading
                ? "Menghubungkan Backend..."
                : connected
                ? "Backend Connected"
                : "Backend Offline"}
            </span>
          </div>

          <p className="text-lg leading-relaxed text-text-secondary">
            Selamat datang kembali,{" "}
            <span className="font-semibold text-primary">Administrator</span>.
          </p>

          <p className="text-lg leading-relaxed text-text-secondary">
            Hari ini terdapat{" "}
            <span className="font-semibold text-primary">
              {stats?.present ?? 0} tamu hadir
            </span>{" "}
            dari total{" "}
            <span className="font-semibold text-primary">
              {stats?.totalInvitation ?? 0} undangan
            </span>
            .
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <Button onClick={handleScanQR}>Scan QR</Button>
          <Button variant="secondary" onClick={handleCreateInvitation}>
            Tambah Undangan
          </Button>
        </div>
      </div>

      <div className="grid gap-7 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Undangan"
          value={stats?.totalInvitation ?? 0}
          subtitle="Total tamu terdaftar"
          icon={Users}
        />

        <StatCard
          title="Sudah Hadir"
          value={stats?.present ?? 0}
          subtitle={`${stats?.percentage ?? 0}% dari total tamu`}
          icon={UserCheck}
        />

        <StatCard
          title="Belum Hadir"
          value={stats?.waiting ?? 0}
          subtitle="Masih menunggu"
          icon={Clock3}
        />

        <StatCard
          title="Persentase"
          value={`${stats?.percentage ?? 0}%`}
          subtitle="Target 80%"
          icon={Percent}
        />
      </div>

      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-primary">Registrasi Terbaru</h2>

          <button
            onClick={() => navigate("/dashboard/invitations")}
            className="text-sm font-semibold text-primary hover:underline"
          >
            Lihat semua →
          </button>
        </div>

        <div className="max-w-3xl">
          <SearchInput
            placeholder="Cari nama wali, murid..."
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

        {listLoading ? (
          <div className="p-10 text-text-secondary">Memuat data...</div>
        ) : recentInvitations.length === 0 ? (
          <EmptyState
            icon={
              isSearching ? <SearchX size={56} /> : <FolderOpen size={56} />
            }
            title={isSearching ? "Data tidak ditemukan" : "Belum ada data"}
            description={
              isSearching
                ? "Coba gunakan kata kunci lain atau ubah filter."
                : "Data undangan akan muncul di sini setelah ditambahkan."
            }
            action={
              !isSearching ? (
                <Button onClick={handleCreateInvitation}>Tambah Undangan</Button>
              ) : undefined
            }
          />
        ) : (
          <DataTable headers={["Nama Wali", "Nama Murid", "Status", "Aksi"]}>
            {recentInvitations.map((item) => (
              <tr
                key={item.id}
                className="border-t border-border transition-all duration-200 hover:bg-secondary/30"
              >
                <td className="px-6 py-5 text-text-primary">{item.guardianName}</td>
                <td className="px-6 py-5 text-text-primary">{item.studentName}</td>
                <td className="px-6 py-5">{renderStatusBadge(item.attendance)}</td>
                <td className="px-6 py-5">
                  <Button
                    variant="outline"
                    className="px-5 py-2 text-sm transition-all hover:scale-105"
                    onClick={() => openDetail(item)}
                  >
                    Detail
                  </Button>
                </td>
              </tr>
            ))}
          </DataTable>
        )}
      </div>

      <InvitationDetailModal
        open={isDetailOpen}
        invitation={selectedInvitation}
        onClose={closeDetail}
      />
    </div>
  );
}
