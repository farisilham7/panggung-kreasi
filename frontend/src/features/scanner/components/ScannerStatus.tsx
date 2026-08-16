import Badge from "../../../components/ui/Badge";

import type {
  ScannerStatus,
} from "../types/scanner.types";

interface ScannerStatusProps {
  status: ScannerStatus;
}

export default function ScannerStatus({
  status,
}: ScannerStatusProps) {
  const label = {
  idle: "Belum Aktif",
  starting: "Menghubungkan Kamera...",
  ready: "Scanner Siap Digunakan",
  scanning: "Memindai Barcode",
  success: "Barcode Berhasil Dibaca",
  error: "Terjadi Kesalahan",
} as const;

  const variant = {
  idle: "secondary",
  starting: "warning",
  ready: "primary",
  scanning: "primary",
  success: "success",
  error: "danger",
} as const;

  return (
    <div
      className="
        rounded-3xl

        border
        border-border

        bg-white

        p-6

        shadow-sm
      "
    >
      <h3
        className="
          text-lg
          font-bold

          text-primary
        "
      >
        Status Scanner
      </h3>

      <div className="mt-5">
        <Badge
          variant={variant[status]}
        >
          {label[status]}
        </Badge>
      </div>
    </div>
  );
}