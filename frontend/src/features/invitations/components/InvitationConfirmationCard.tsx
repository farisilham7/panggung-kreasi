import {
  AlertCircle,
  CheckCircle2,
} from "lucide-react";

import Button from "../../../components/ui/Button";

interface InvitationConfirmationCardProps {
  loading?: boolean;

  note?: string;
  onNoteChange?: (value: string) => void;

  onConfirm: () => void;

  onCancel?: () => void;
}

export default function InvitationConfirmationCard({
  loading = false,
  note = "",
  onNoteChange,
  onConfirm,
  onCancel,
}: InvitationConfirmationCardProps) {
  return (
    <div
      className="
        mt-6

        rounded-3xl

        border
        border-border

        bg-white

        p-7

        shadow-sm
      "
    >
      {/* ==========================
          Header
      ========================== */}

      <div
        className="
          flex
          items-start
          gap-4
        "
      >
        <div
          className="
            rounded-full

            bg-amber-100

            p-3
          "
        >
          <AlertCircle
            size={22}
            className="text-amber-600"
          />
        </div>

        <div>
          <h3
            className="
              text-xl
              font-bold

              text-primary
            "
          >
            Konfirmasi Registrasi
          </h3>

          <p
            className="
              mt-2

              max-w-xl

              text-sm

              leading-6

              text-text-secondary
            "
          >
            Pastikan identitas wali murid
            yang tampil sudah benar sebelum
            melakukan registrasi kehadiran.
          </p>
        </div>
      </div>

      {/* ==========================
          Catatan (opsional)
      ========================== */}

      {onNoteChange && (
        <div className="mt-6">
          <label className="mb-2 block text-sm font-semibold text-primary">
            Catatan (opsional)
          </label>

          <textarea
            value={note}
            onChange={(e) => onNoteChange(e.target.value)}
            disabled={loading}
            rows={2}
            placeholder="Misal: datang terlambat, membawa 2 anak, dll."
            className="w-full rounded-2xl border border-border px-4 py-3 text-sm outline-none transition-all duration-300 focus:border-primary focus:ring-4 focus:ring-primary/10"
          />
        </div>
      )}

      {/* ==========================
          Action
      ========================== */}

      <div
        className="
          mt-8

          flex

          flex-col

          gap-4

          sm:flex-row
        "
      >
        {onCancel && (
          <Button
            variant="secondary"
            className="flex-1"
            onClick={onCancel}
            disabled={loading}
          >
            Batalkan
          </Button>
        )}

        <Button
          className="flex-1"
          onClick={onConfirm}
          disabled={loading}
        >
          <CheckCircle2 size={18} />

          {loading
            ? "Memproses..."
            : "Konfirmasi Kehadiran"}
        </Button>
      </div>
    </div>
  );
}