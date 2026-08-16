import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

import Button from "../../../components/ui/Button";
import Badge from "../../../components/ui/Badge";

import type { Student } from "../types/student.types";

interface StudentDetailModalProps {
  open: boolean;
  student: Student | null;
  onClose: () => void;
}

export default function StudentDetailModal({
  open,
  student,
  onClose,
}: StudentDetailModalProps) {
  if (!student) {
    return null;
  }

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-6"
          >
            <div className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl">
              {/* Header */}
              <div className="flex items-center justify-between border-b px-8 py-6">
                <div>
                  <h2 className="text-3xl font-bold text-primary">Detail Siswa</h2>
                  <p className="mt-2 text-text-secondary">
                    Informasi lengkap data siswa.
                  </p>
                </div>

                <button
                  onClick={onClose}
                  className="rounded-xl p-2 hover:bg-secondary"
                >
                  <X size={24} />
                </button>
              </div>

              {/* Body */}
              <div className="grid flex-1 gap-6 overflow-y-auto p-8 md:grid-cols-2">
                <DetailItem label="Nama Siswa" value={student.name} />
                <DetailItem label="NIS" value={student.nis} />
                <DetailItem label="Kelas" value={student.className} />
                <DetailItem label="Nama Wali" value={student.guardianName} />

                <div>
                  <div className="text-sm font-medium text-text-secondary">Status Kehadiran</div>
                  <div className="mt-2 rounded-2xl bg-secondary/40 px-4 py-3">
                    <Badge
                      variant={
                        student.attendance === "Hadir"
                          ? "success"
                          : student.attendance === "Ditolak"
                          ? "danger"
                          : "warning"
                      }
                    >
                      {student.attendance}
                    </Badge>
                  </div>
                </div>

                <DetailItem
                  label="Terdaftar"
                  value={
                    student.createdAt
                      ? new Date(student.createdAt).toLocaleString("id-ID")
                      : "-"
                  }
                />
              </div>

              {/* Footer */}
              <div className="flex justify-end border-t px-8 py-6">
                <Button variant="outline" onClick={onClose}>
                  Tutup
                </Button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

interface DetailItemProps {
  label: string;
  value?: string;
}

function DetailItem({ label, value }: DetailItemProps) {
  return (
    <div>
      <div className="text-sm font-medium text-text-secondary">{label}</div>
      <div className="mt-2 rounded-2xl bg-secondary/40 px-4 py-3 font-semibold">
        {value || "-"}
      </div>
    </div>
  );
}
